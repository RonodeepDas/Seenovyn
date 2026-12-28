import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { enquirySchema } from "@/lib/enquiries/schema";
import { allowEnquirySubmission } from "@/lib/enquiries/rate-limit";
import { submitEnquiry } from "@/lib/enquiries/submit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;

function response(body: unknown, status: number): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function readJsonLimited(request: NextRequest): Promise<unknown> {
  if (!request.body) {
    throw new Error("The request body is empty.");
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new RangeError("The request body is too large.");
    }
    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return JSON.parse(new TextDecoder().decode(body));
}

function expectedOrigin(): string | undefined {
  const configured = process.env.APP_ORIGIN;
  if (!configured) return undefined;

  try {
    const url = new URL(configured);
    if (process.env.NODE_ENV === "production" && url.protocol !== "https:") {
      return undefined;
    }
    return url.origin;
  } catch {
    return undefined;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const origin = request.headers.get("origin");
  const allowedOrigin = expectedOrigin();
  if (!origin || !allowedOrigin || origin !== allowedOrigin) {
    return response({ error: "This request could not be accepted." }, 403);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return response({ error: "The request is too large." }, 413);
  }

  const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return response({ error: "Send the enquiry as JSON." }, 415);
  }

  let body: unknown;
  try {
    body = await readJsonLimited(request);
  } catch (error) {
    if (error instanceof RangeError) {
      return response({ error: "The request is too large." }, 413);
    }
    return response({ error: "The request body is not valid JSON." }, 400);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return response({ error: "Please review the required enquiry details." }, 400);
  }

  if (parsed.data.website) {
    return response({ error: "This request could not be accepted." }, 400);
  }

  const requestId = randomUUID();
  try {
    const allowed = await allowEnquirySubmission(
      parsed.data.email,
      request.headers.get("x-forwarded-for"),
    );
    if (!allowed) {
      return response({ error: "Too many submissions. Please try again in a little while." }, 429);
    }

    const result = await submitEnquiry(parsed.data);
    if (result.kind === "conflict") {
      return response(
        { error: "This submission changed. Start a new enquiry and try again." },
        409,
      );
    }

    return response({ referenceNumber: result.referenceNumber }, 201);
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "enquiry_submission_failed",
        requestId,
        errorType: error instanceof Error ? error.name : "UnknownError",
      }),
    );
    return response(
      {
        error:
          "We could not save your enquiry just now. Your answers are still here; please try again shortly.",
        requestId,
      },
      503,
    );
  }
}