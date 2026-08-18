# PVDEFEND website

Production website for **PVDEFEND** — Solar Panel Bird Protection Specialists.

This is a new, standalone Next.js application. It is not a redesign of a previous site and does not depend on a CMS or database.

## Stack

- Next.js App Router (static pages + one lead API route)
- TypeScript
- First-party CSS (no UI kit)
- Environment-based business config for domain, email and tracking IDs

## Local development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

The app listens on `0.0.0.0:3000` so Cloud Agent port forwarding and Vercel both work.

## GitHub + Vercel preview

1. Create an empty GitHub repository (for example `pvdefend`).
2. Push this branch, then import the repo in [Vercel](https://vercel.com/new) as a Next.js project.
3. Set `NEXT_PUBLIC_SITE_URL` to the Vercel URL (and later to the real domain).

Framework preset: **Next.js**. Root directory: repository root. Build command: `next build`.

Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_DOMAIN` to the live domain before launch.

## Leads

`POST /api/leads/` accepts the free-check form (including an optional photo).

Configure any of:

- `RESEND_API_KEY` + `LEAD_TO_EMAIL` / `LEAD_FROM_EMAIL` to send email
- `LEAD_WEBHOOK_URL` to POST JSON to a CRM or Zapier
- `LEAD_STORE_PATH` to write JSON (and photos) to disk

If none are set, the API still validates the request. Wire delivery before launch.

## Analytics

Leave tracking IDs blank until they exist:

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `NEXT_PUBLIC_META_PIXEL_ID`
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`

Events are also pushed to `window.dataLayer` for phone clicks, form submits, free-check CTAs, pricing engagement and social clicks. Leaflet QR traffic can use `?src=qr`.

## Trust claims

Insurance, trade memberships, review counts and accreditations are **not** published unless marked `published: true` in `src/lib/site.ts`. Do not invent MCS, NAPIT, Google ratings or manufacturer approvals.

## Adding a town page

1. Add an entry to `src/lib/locations.ts` with genuinely local copy.
2. The rewrite in `next.config.ts` will expose `/solar-panel-bird-proofing-{slug}/`.
3. Rebuild.

## Brand assets

Logos, OG image and installation photography live in `public/brand` and `public/images`.

If you have the original PVDEFEND artwork (the attached print logo and real job photos), replace:

- `public/brand/logo-full.webp` / `logo-full.png`
- `public/brand/shield.webp`
- `public/brand/og-1200x630.jpg`
- `public/images/install-*.jpg` and before/after photos

Keep filenames the same so components do not need to change.
