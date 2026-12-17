# CaterPro client deployment notes

## Vercel setup
1. Push the existing client history to `dev-marufbillah/caterpro-client` before importing it. Do not create a new repository or replace its history.
2. In the intended Vercel account (`dev-marufbillah`), import the client repository. Framework: Next.js; root directory: `.`; build command: `npm run build`; install command: `npm ci`.
3. Add Production (and Preview/Development if needed) variables:
   - `NEXT_PUBLIC_API_URL=https://<API-origin>/api`
   - `NEXT_PUBLIC_AUTH_URL=https://<API-origin>`
   - `NEXT_PUBLIC_SITE_URL=https://<client-origin>`
4. Deploy, then verify `/`, `/packages`, `/about`, `/contact`, `/login`, `/register`, all `/dashboard/*` refresh paths, and an unknown path. The last should render CaterPro's 404.

## Express API
The API is a long-running Express service and should be deployed to a Node host (Render/Railway/etc.) unless a serverless conversion is explicitly implemented and tested. See the server repository `render.yaml` and `PRODUCTION_SETUP.md`. Set the API CORS allowlist to the exact Vercel production origin and set `BETTER_AUTH_URL` to the API origin.

No live CaterPro Vercel project or production URL has been configured/verified yet. Do not treat a Vercel import screen or local preview as a production deployment.
