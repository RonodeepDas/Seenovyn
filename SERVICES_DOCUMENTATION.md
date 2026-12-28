# Services documentation

The canonical service categories are in `src/lib/services.ts`; the same identifiers are enforced by server validation and PostgreSQL.

| Enquiry category | Public description | Conditional questions |
| --- | --- | --- |
| `ai-video` — AI Video Production & Editing | AI-assisted video production and editing | Video deliverable, source material available, optional platforms |
| `creative-production` — Graphics & Creative Production | Graphic design, realistic AI visuals, motion graphics, creative advertising | One or more creative formats; optional visual direction |
| `web-development` — Website Design & Development | Website design and development | Website goal; optional existing website URL |
| `business-automation` — Business AI Solutions & Automation | AI-powered business automation and custom solutions | Process to improve; optional current tools |
| `custom-project` — Custom Projects | Other creative technology or AI project | Project focus |

The Portfolio page presents six illustrative capability concepts covering video, realistic visuals, graphics, motion/advertising, websites, and AI business solutions. These are not service case studies or client outcomes.

To change service content, update `src/lib/services.ts` and keep IDs aligned in `src/lib/enquiries/schema.ts`, `src/lib/db/schema.ts`, the initial SQL migration, and the form. Avoid adding services or results without owner confirmation.
