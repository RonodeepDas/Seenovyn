# Brand guidelines

## Confirmed positioning

Seenovyn is a creative technology and AI solutions studio serving businesses, startups, individual creators, and entrepreneurs. The supplied tagline is **Get Seen. Grow with AI.**

## Visual direction

- Premium, modern, technology-oriented, creative, and visually distinctive.
- Use strong typography, spacious editorial layouts, and cinematic visual storytelling.
- Use restrained cyan-to-violet light effects inspired by the supplied logo.
- Preserve legibility and calm contrast in both light and dark themes.
- Keep motion subtle, purposeful, and disabled or reduced for visitors who request reduced motion.

## Logo

The current logo asset is `public/seenovyn-logo.jpeg`, referenced by `brand.logo` in `src/lib/brand.ts`. Replace the file at that path to update it site-wide. Preserve the original artwork and aspect ratio; do not redraw or recolor the mark without owner approval.

## Color source

Brand palette and typography tokens are centralized at the top of `src/app/globals.css` (`--brand-navy`, `--brand-cyan`, `--brand-violet`, `--brand-magenta`, and `--font-sans`); semantic foreground/background tokens are separate for light and dark themes. Brand name, tagline, logo path, and social URLs are in `src/lib/brand.ts`.

## Voice and factual boundaries

- Clear, curious, collaborative, and direct.
- Describe what Seenovyn can explore or create; do not promise outcomes.
- Do not invent client names, work, testimonials, awards, metrics, years in business, or company history.
- Portfolio art is labeled as concept work, not completed client work.

## Official social links

Centralized in `src/lib/brand.ts`:

- Instagram: https://www.instagram.com/seenovyn/
- YouTube: https://www.youtube.com/channel/UCC3CVXXTVrX8vOqaygM18SA

No social feed is embedded. Detailed post and video references were unavailable during initial implementation; add them only after the owner supplies source material.
