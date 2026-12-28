import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Seenovyn handles the information provided through its project enquiry form.",
};

export default function PrivacyPage() {
  return (
    <section className="section page-shell legal-page">
      <span className="eyebrow">PRIVACY</span>
      <h1>Privacy notice</h1>
      <p className="legal-updated">Last updated: December 2026</p>
      <p>
        This notice explains what the Seenovyn website collects when you send a project enquiry and why. It is an operational notice, not a claim of GDPR compliance or legal advice.
      </p>

      <h2>Information you provide</h2>
      <p>
        The enquiry form asks for your name, email address, client type, selected service, and project description. You may also provide a phone or WhatsApp number, organization name, expected outcome, budget, timeline, and up to five reference links. Service-specific questions change based on the service you select. Please do not submit sensitive personal information or confidential material through the form.
      </p>

      <h2>Why it is used</h2>
      <p>
        The information is used to understand and respond to your project enquiry. It is stored in a PostgreSQL database hosted by Neon for the current deployment configuration; the public website is hosted by Render. The database connection uses TLS, and its URL is kept server-side. The public website does not expose enquiry records or provide an enquiry search endpoint.
      </p>

      <h2>Abuse prevention and site preferences</h2>
      <p>
        The form uses a short-lived rate limit. It stores keyed, one-way hashes derived from your normalized email address and, when supplied by the hosting proxy, your IP address. The rate-limit records are marked to expire after 30 minutes and are cleaned up during subsequent form requests. Your theme preference is stored in your browser so the site can remember light or dark mode. The form does not save draft answers in browser storage.
      </p>

      <h2>Retention and access</h2>
      <p>
        Enquiry records are retained while they are needed to respond and maintain relevant business records. The database does not currently enforce an automatic deletion schedule; the site owner should review records and establish a retention period appropriate to the business. Database credentials must remain private and database access should be limited to authorized people and services.
      </p>
      <p>
        The free hosting plans have usage and availability limits and are not production-grade services. The database is accessed over the public network using TLS and database credentials; its selected region determines where enquiry records are stored. The site owner should review Render’s and Neon’s terms and current privacy information before accepting real enquiries.
      </p>

      <h2>External websites</h2>
      <p>
        Links to Instagram and YouTube take you to those services. The Seenovyn website does not embed social feeds. Those websites have their own privacy practices.
      </p>

      <h2>Questions or privacy requests</h2>
      <p>
        To ask about information in an enquiry, use the <Link href="/start-project">project enquiry form</Link> and identify your message as a privacy request. Do not include more personal information than is needed to locate the enquiry.
      </p>
    </section>
  );
}