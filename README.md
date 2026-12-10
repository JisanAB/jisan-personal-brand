# Jisan Al Banna — Personal Portfolio

The personal portfolio and personal-brand website of **Jisan Al Banna**, CSE undergraduate at AIUB (Dhaka, Bangladesh) and aspiring software engineer, building products under **The Sun Way Ltd.**

**Live:** https://jisanalbanna.me

## What this site is

A fast, static Next.js site that presents my work the way a client or recruiter actually reads it: services, real case studies of live products, measurable results, and a direct way to contact me.

- **Hero** — who I am, what I build, with my real profile photo and an Open Graph image
- **Services** — the three kinds of work I take on
- **Case Studies** — RQ Pharma (medicine e-commerce, 1,188+ verified medicines), The Sunway Limited Chatbot (Facebook Page chatbot SaaS), and Dawatnama (digital invitation service, 18 templates) — each linking to the live product on its own subdomain of jisanalbanna.me
- **Results** — counted-up stats from the live products
- **Contact** — a pre-filled email CTA (no booking system yet, so no fake booking link)

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (theme tokens, no hard-coded colours in components) |
| Animation | Framer Motion, respecting `prefers-reduced-motion` |
| Icons | lucide-react |
| Fonts | Inter + Plus Jakarta Sans via `next/font` |
| Hosting | Vercel (Hobby), auto-deploy on push to `main` |
| Domain | jisanalbanna.me (apex redirects to www) |

All copy lives in typed data files (`/data/site.ts`, `/data/home.ts`) — components contain no hard-coded text. Dependency versions are pinned exactly in `package.json`.

## Frontend / Backend / Database

| Layer | Done? | Notes |
|---|---|---|
| Frontend | Yes | Next.js App Router, React server + client components, Tailwind v4 theme |
| Backend | No | Not needed — the page is fully static; the CTA is a pre-filled `mailto:` link |
| Database | No | Content is typed data files edited in code; no user data is collected |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build` (passes clean, with `tsc --noEmit` and ESLint at 0 errors).

## My live products

- **The Sunway Limited Chatbot** — https://chatbot.jisanalbanna.me
- **RQ Pharma** — https://rqpharma.jisanalbanna.me
- **Dawatnama** — https://dawatnama.jisanalbanna.me
- **QALB (prayer tracker)** — https://qalb.jisanalbanna.me
- **Live Location** — https://live.jisanalbanna.me
- More on my GitHub profile: https://github.com/jisanalbanna

## Contact

- Email — jisanbanna@gmail.com
- LinkedIn — https://www.linkedin.com/in/jisan-al-banna-167b04247/
- GitHub — https://github.com/jisanalbanna

---

© 2026 The Sun Way Ltd. — All Rights Reserved
