# CaterPro client deployment notes

## Current Vercel state
- Existing Vercel project: `caterpro-client`, linked to `dev-marufbillah/caterpro-client` on `main`.
- Framework: Next.js; repository root (default root); install `npm ci`; build `npm run build`.
- Current production alias: `https://caterpro-client-five.vercel.app`.
- `NEXT_PUBLIC_SITE_URL` is set on Production and Preview to that alias.
- A deployment from the current pushed commit built successfully. The alias currently requires Vercel authentication, so it is not yet a public launch. The refreshed redesign still needs to be pushed and deployed.
- `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_AUTH_URL` must be set only after the backend has a verified HTTPS origin. Do not point production at localhost or a placeholder.

## Final Vercel release steps
1. Push the refreshed client changes to the existing `main` branch without rewriting history.
2. After the API origin is verified, add Production and Preview variables:
   - `NEXT_PUBLIC_API_URL=https://<verified-api-origin>/api`
   - `NEXT_PUBLIC_AUTH_URL=https://<verified-api-origin>`
   - `NEXT_PUBLIC_SITE_URL=https://caterpro-client-five.vercel.app`
3. Redeploy the current commit with those variables.
4. In project Settings → Deployment Protection, set production domains to public (Standard Protection for preview URLs, if available) so visitors do not receive Vercel's sign-in screen.
5. Verify `/`, `/packages`, `/about`, `/contact`, `/login`, `/register`, dashboard refresh routes, assets, API connectivity and production auth from an anonymous browser.

## Express API (Oracle Always Free staging)
- The selected target is an Oracle Cloud **Always Free-eligible VM only**. No VM has been provisioned and no API origin is known. Do not switch to Pay As You Go or create paid resources. If Oracle requires a payment method or paid resource, stop and ask the owner.
- Follow `caterpro-server/ORACLE_ALWAYS_FREE.md` for secure Atlas `/32` allowlisting, host-side secrets, HTTPS, health checks, and deployment. The API code already binds to `0.0.0.0` and `process.env.PORT`.
- The server repository's `render.yaml` is not used for Oracle and specifies a Render Starter plan; do not deploy it.
- Only after the API has a verified HTTPS origin and `/api/health` reports database/auth readiness, set Vercel Production and Preview variables `NEXT_PUBLIC_API_URL=<verified-origin>/api` and `NEXT_PUBLIC_AUTH_URL=<verified-origin>`, then redeploy. Do not set a placeholder, localhost, or HTTP URL.

## Vercel Deployment Protection
The existing production alias previously returned Vercel's authentication page to anonymous requests. Protection is enabled on deployments. Inspect the current Vercel project settings before release; do not disable or bypass protection without the owner's explicit approval. If it remains protected, public availability cannot be claimed.

No custom domain has been supplied. Preserve the existing Vercel alias unless the owner provides an exact domain and completes DNS configuration.
