# CaterPro — Events, beautifully served

A premium catering service management platform for discovering fixed-price menus, booking events, managing catering businesses, and paying securely after service completion.

## Project Links
- Vercel project: `caterpro-client` linked to the existing GitHub repository; current deployment is protected and the refreshed design still needs a production API URL before public launch
- Current Vercel alias: https://caterpro-client-five.vercel.app (not yet publicly accessible)
- Client repository: https://github.com/dev-marufbillah/caterpro-client
- Server repository: https://github.com/dev-marufbillah/caterpro-server

## Features
- Premium editorial experience with a six-scene, scroll-controlled culinary image sequence and accessible reduced-motion fallback
- Responsive public pages, authentic live-data states, cinematic visual assets and purposeful motion
- Live package catalogue with backend search, category/price filters, sort and pagination
- Customer, Catering Manager and Admin dashboards with role-based access
- Embedded package menu management and booking lifecycle
- Backend-calculated totals; full payment only after service is Completed
- BetterAuth email/password and Google sign-in; MongoDB adapter and JWT plugin
- Stripe/SSLCommerz server verification, unique transaction IDs and duplicate-payment protection
- Gemini-powered CaterPro Assistant grounded on live package records
- MongoDB aggregation dashboard analytics, PDF booking summaries, email hooks and wishlist

## Tech stack
Next.js App Router, React, TypeScript, Tailwind CSS v4, Framer Motion, BetterAuth, Express, MongoDB/Mongoose, Stripe, SSLCommerz, Gemini, PDFKit.

## Local development
```bash
cp .env.example .env.local
# Set NEXT_PUBLIC_API_URL and NEXT_PUBLIC_AUTH_URL for the Express API
npm install
npm run dev
```
Server setup and seed instructions are in the separate server repository README. The client requires the API server and valid MongoDB/auth configuration for live data and sign-in.

## Environment variables
- `NEXT_PUBLIC_API_URL`: public API base ending in `/api` (e.g. `https://your-api.example.com/api`)
- `NEXT_PUBLIC_AUTH_URL`: BetterAuth server origin (e.g. `https://your-api.example.com`)
- `NEXT_PUBLIC_SITE_URL`: canonical production client origin used by sitemap/robots (e.g. `https://your-site.example.com`)

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for the production checklist.

Never place secret keys in `NEXT_PUBLIC_*` variables. Keep all provider secrets on the server. No secrets belong in source control.

## Deployment
Deploy the Next.js app to Vercel and the API to a Node-compatible host. Set the environment variables above in Vercel. Set `CLIENT_URL` and `BETTER_AUTH_URL` on the server, configure MongoDB network access, and provision payment/Google/Gemini credentials server-side. Test private-route refresh and payment callbacks against the deployed origins.
