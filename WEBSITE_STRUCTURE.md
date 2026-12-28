# Website structure

| Route | Purpose | Main components |
| --- | --- | --- |
| `/` | Positioning, services preview, capability concepts, project CTA | `SectionHeading`, `ConceptArt`, `Callout` |
| `/services` | Confirmed service categories and descriptions | `serviceCategories`, `Callout` |
| `/portfolio` | Editorial capability concepts, clearly distinguished from client work | `capabilityConcepts`, `ConceptArt` |
| `/about` | Confirmed business positioning and approach | `SectionHeading`, `Callout` |
| `/start-project` | Guided client enquiry | `EnquiryForm` |
| `/privacy` | Collection and handling notice | Static page |
| `POST /api/enquiries` | Validates and stores an enquiry; no read operation | Enquiry service |
| `GET /api/health` | Readiness check that returns only `ok` or `unavailable` | Database client |

The shared layout provides navigation, persisted light/dark theme, and footer social links. The official logo and social URLs are centralized in `src/lib/brand.ts`. Pages do not embed external social feeds.
