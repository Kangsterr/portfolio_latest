# Harkirat Kaur · Portfolio

Personal data science portfolio built with [Next.js](https://nextjs.org) (App Router, TypeScript).

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Where things live

| What | File |
| --- | --- |
| Landing page sections | `app/page.tsx` |
| Hero "desk" cards (badges, charts, photos) | `components/Hero.tsx` |
| Career progression chart | `components/CareerChart.tsx` |
| Career roles and dates | `data/career.ts` |
| Anomaly detection polaroid | `components/AnomalyChart.tsx` |
| Styles, colours, fonts | `app/globals.css` |
| Images | `public/images/` |

To add a role, add a line to `data/career.ts`. Use `end: null` for the current role.

## Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub (the free Hobby plan is fine for a personal site).
2. **Add New → Project**, import this repository, keep the defaults and click **Deploy**.
3. Every push to `main` redeploys automatically.

## Custom domain

1. Buy a domain (for example on Cloudflare Registrar, Porkbun or Namecheap).
2. In Vercel: **Project → Settings → Domains → Add**, and enter the domain.
3. Add the DNS records Vercel shows at your registrar. HTTPS is set up automatically.
