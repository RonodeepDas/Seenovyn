# Design system

## Foundations

- Typography: native system sans-serif stack; no remote font dependency.
- Layout: centered 1160px desktop shell, responsive fluid sizing, and generous whitespace.
- Surfaces: low-contrast borders and raised cards; avoid unnecessary decoration.
- Radius: 10–28px, depending on component scale.
- Motion: short state transitions only; global reduced-motion handling is included.

## Theme tokens

Light and dark semantic tokens live in `src/app/globals.css`: `--bg`, `--surface`, `--surface-raised`, `--surface-soft`, `--text`, `--muted`, `--line`, `--accent`, `--accent-bright`, `--navy`, and `--footer`. The `ThemeProvider` uses system preference initially and persists explicit preference under `seenovyn-theme`.

## Components

- `button--primary`: gradient enquiry action
- `button--outline`: secondary action
- `eyebrow`: compact uppercase section label
- `section-heading`: reusable page-section heading
- `service-card`: service navigation card
- `concept-card` and `concept-art`: labelled visual capability concepts
- `Callout`: reusable project CTA
- form fields use explicit labels, visible focus rings, validation text, and mobile-friendly targets

## Accessibility

- Use semantic headings and landmarks.
- Keep visible keyboard focus.
- Use descriptive control labels and form error messages.
- Decorative artwork is hidden from assistive technology; concept status is conveyed in visible text.
- Observe `prefers-reduced-motion`.

## Responsive layout

Primary breakpoints are 980px and 720px, with a narrow 390px adjustment. Validate future content at phone, tablet, and desktop widths; avoid fixed-width copy or controls.
