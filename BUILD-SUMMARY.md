# Jisan Personal Brand — Foundation + Home Page: Build Summary

Built 2026-12-08 (Asia/Dhaka). Phase 1 only — no other pages were created.

**LIVE 2026-12-08: https://jisan-personal-brand.vercel.app/** (Vercel production; v2 deployment dpl_CG1g5XBHa8HPTmvRTKJ1QQEPBUHs, verified READY). GitHub repo created 2026-12-08: https://github.com/JisanAB/jisan-personal-brand (public) — the GitHub App could not create it (403), so it was created in Jisan's own browser session, then the code was snapshot-pushed via the connector. Note: the two binary images (`public/jisan-profile.jpg`, `public/og.jpg`) cannot travel in a UTF-8 snapshot push, so they live in the Vercel deployment; add them to the repo by a normal git push from a local checkout before enabling GitHub-based auto-deploy, or the GitHub build would miss the hero photo and OG image. Dependency versions in `package.json` are pinned exactly (no `^` ranges) so a rebuild without `package-lock.json` cannot drift.

## What was built
Next.js (App Router) + TypeScript (strict) + Tailwind CSS v4 + Framer Motion + lucide-react foundation, with the complete Home page: sticky Navbar (skip-link, mobile hamburger), Hero, TrustStrip marquee, Stats with scroll count-up, Services (3 cards), Case Studies (3 cards), Final CTA, Footer. All copy lives in `/data/site.ts` and `/data/home.ts`; components contain no hard-coded text. Colors/fonts are Tailwind theme tokens in `app/globals.css` (`@theme`). Animations respect `prefers-reduced-motion`. Metadata + Open Graph set in `app/layout.tsx`.

## Verification
- `npm run build` — passes (static `/` route)
- `npx eslint .` — 0 errors
- `npx tsc --noEmit` — 0 errors
- Production server smoke test — HTTP 200, all sections rendered

## Frontend / Backend / Database

| Layer | Done? | What was done / how it runs without it |
|---|---|---|
| Frontend | Yes | Next.js App Router, React server + client components, Tailwind v4 theme, Framer Motion, next/font (Inter + Plus Jakarta Sans) |
| Backend | No | Not needed for this phase — the page is fully static. The CTA is a pre-filled `mailto:` link. A booking API / contact form backend can be added in a later phase. |
| Database | No | All content is typed data files in `/data`, edited in code. No user data is collected, so no database is needed yet. |

## Real content used (nothing invented)
Jisan Al Banna, CSE undergraduate at AIUB, Dhaka, Bangladesh; expected graduation Q1 2028; email jisanbanna@gmail.com; GitHub JisanAB; LinkedIn jisan-al-banna-167b04247. Stats: 6+ live products, 1,188 verified medicines / 61 generics (RQ Pharma), 18 templates (Dawatnama). Case studies: RQ Pharma, The Sunway Limited Chatbot (15/15 isolation tests), Dawatnama.

## Assumptions
- No reference design, brand colors, fonts or copy were supplied, so: primary #047857, background #FFFFFF, surface #F6F8F7, text #12211A (WCAG AA), Inter body + Plus Jakarta Sans headings.
- Audience set to startup founders, local businesses and internship recruiters; tone confident/friendly/no jargon; CTA "Book a Free Call".
- Trust strip lists Jisan's own shipped products/brands — no press/client logos exist, so none were invented.
- `next/image` is in the stack but unused in this phase: no real photos were supplied, and no stock/invented imagery was added.

## Jisan must provide (placeholders are marked in code)
1. A real booking link (Cal.com/Calendly) to replace the mailto CTA — marked `[PLACEHOLDER]` in `data/site.ts`.
2. An OG image (1200×630) at `/public/og.jpg` — marked in `app/layout.tsx`.
3. The final production domain to replace the placeholder `metadataBase`.
4. Optional: a real logo file, if he wants one instead of the "Jisan." wordmark.
