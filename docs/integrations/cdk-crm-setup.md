# CDK CRM through Fortellis: deployment and pilot setup

LOTIQ's connector is a read-only import of the Fortellis **CDK CRM Get Sales Leads** delta feed. The app uses Fortellis OAuth 2.0 client credentials on the server. It is not a per-dealership OAuth redirect flow: Fortellis app credentials mint the bearer token, while the dealership's active `Subscription-Id` supplies the subscription context for API requests.

## Fortellis prerequisites

1. Register the LOTIQ application in Fortellis and retrieve its API Key and API Secret from the app's credentials page.
2. Request and activate the CDK CRM Get Sales Leads API for the LOTIQ app. Complete the required Fortellis approval/certification and Marketplace steps.
3. Have the pilot dealership approve/activate the app and API subscription. Obtain the active `Subscription-Id` for that dealership. Implementing the API client alone does not grant production access. Confirm current CDK/Fortellis commercial terms, certification requirements, access, and any per-location/per-call pricing directly with Fortellis before a production rollout.

Official references: [Fortellis client credentials flow](https://docs.fortellis.io/docs/tutorials/solution-integration/client-credentials-flow/), [CDK CRM Get Sales Leads specification](https://apidocs.fortellis.io/apis/518e21e3-a823-44d5-9801-f238d1323f5e), and [Fortellis API Directory](https://docs.fortellis.io/docs/general/api-directory-marketplace/api-directory/).

## Vercel configuration

Add these environment variables to the Vercel project for the production environment. Use Vercel's secret-value UI; never commit actual values or expose the Fortellis values with a `NEXT_PUBLIC_` prefix.

- `FORTELLIS_API_KEY` — Fortellis app API Key.
- `FORTELLIS_API_SECRET` — Fortellis app API Secret.
- `CRON_SECRET` — a unique, high-entropy secret used only to authorize the Vercel Cron endpoint. A secure local generator is `openssl rand -base64 32`.
- `SUPABASE_SERVICE_ROLE_KEY` — the existing server-side Supabase service key used by LOTIQ API routes.
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — the LOTIQ Supabase project configuration already used by the app.

`vercel.json` schedules `GET /api/integrations/cdk/cron` at `0 10 * * *` UTC (once daily). The route fails closed unless the request has `Authorization: Bearer <CRON_SECRET>`. The schedule is not operational until the Vercel deployment and its production environment contain the required secrets. Vercel Cron does not guarantee retry of a failed invocation; LOTIQ persists per-dealership failure state, and the next scheduled/manual attempt safely repeats the bounded, idempotent import.

## Connect and sync

In LOTIQ Dashboard → Settings → CDK CRM (Fortellis), an owner, admin, or manager enters the dealership's active `Subscription-Id`. LOTIQ mints an app-level bearer token server-side and performs a one-record lead-search request to verify that credentials, subscription, and API activation work before saving the connection as connected. Secrets and bearer tokens are never returned to the browser. All dashboard users can read their dealership's connection status; only owners, admins, and managers can configure, disconnect, or manually sync it.

A manual sync is available in the same Settings card. The first import starts just under seven days back; later imports start from the last successful sync with a five-minute overlap, always clamped inside the provider's seven-day limit. The implementation requests pages of 100 and caps a run at 100 pages. It upserts by the provider's `activityId`, so retries and the overlap are idempotent. A failed run does not advance the successful-sync timestamp.

The connector stores only the event ID, provider lead type, source-created time, and lead-source identifiers. It does not store customer or opportunity IDs, names, email addresses, phone numbers, or full provider payloads. Dealership-scoped RLS protects stored lead events and sync history.

## Current scope and activation status

The lead import is read-only; it does not write back to CDK. Automatic lead-owner assignment remains disabled until LOTIQ's owner selects a concrete routing rule and responsible owner or round-robin list. The integration must not be described as live until Fortellis app credentials, dealer subscription approval, Vercel production environment configuration, deployment, and a successful authorized sync are all confirmed.
