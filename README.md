# Argo Growth

Marketing site for **Argo Growth** — a personal-branding studio for founders, operators, executives and investors. We fly to you, produce a full day of content, then edit, package and distribute it across LinkedIn, Instagram, YouTube and X.

Dark, minimal, Raycast-inspired aesthetic with smooth momentum scrolling, cursor spotlight, scroll-progress gradient and a sans + italic-serif type system.

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router)
- TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- shadcn-style UI primitives (Radix + class-variance-authority)
- [Framer Motion](https://www.framer.com/motion/) — reveals, scroll progress, cursor glow
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth scroll
- Fonts: Hanken Grotesk (display), Inter (body), Fraunces (italic serif accents)

## Pages

- `/` — long-scroll landing (hero, platforms, social proof, problem, philosophies, what we do, the Argo difference, who it's for, CTA)
- `/work` — case studies
- `/process` — the in-person production process + FAQ
- `/about` — story and principles
- `/book-a-call` — booking form

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description                       |
| --------------- | --------------------------------- |
| `npm run dev`   | Start the dev server              |
| `npm run build` | Production build                  |
| `npm run start` | Serve the production build        |
| `npm run lint`  | Lint                              |

## Notes

- The content showcase reels and case-study figures are illustrative placeholders — swap in real shoot footage and results when available.
- The booking form simulates submission client-side; wire it to an API route or email service before going live.
