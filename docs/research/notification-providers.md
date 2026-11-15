# Notification providers compared with building in-house

Research for issue #6 (map #4, "Map: Notification system"). This file lists facts only and makes no recommendation. The choice comes later, scored against product requirements that are not decided yet.

**Checked:** 2026-11-14. Package versions come from the npm registry on that date. Pricing pages change often, so recheck them before deciding.

**Sources:** official docs, pricing pages, SDK repos and npm tarballs. Claims marked *(source)* come from reading package code, not docs. Claims marked *unverified* could not be confirmed from a primary source.

## How Cadence is built

Each option was checked against these constraints:

- One Node process and one SQLite file through synchronous `better-sqlite3` and Drizzle. There is no worker or job queue, and the app cannot run on more than one machine ([ADR 0006](../adr/0006-one-sqlite-file-through-drizzle.md)).
- React 19.2 and React Router 8.3 in framework mode, with server loaders and actions doing SSR (`package.json`).
- Email goes through Postmark's HTTP API using a server token, on the `outbound` stream, as text bodies only. Without a token, each message is written to `.outbox/` as a JSON file, which is how dev and tests work (`app/lib/mailer.server.ts`).
- `users` has `id` (integer), `name`, `email` and `role`. `courses` belong to an instructor, and `enrollments` link users to courses. A course is the natural "tenant-like" scope for per-course preferences (`app/db/schema.ts`).

Every hosted provider below runs workflows, delays, digests and delivery retries on its own servers. Cadence needs no worker for that: a loader or action makes one HTTP call. That call is still a network round trip and a failure mode inside the request, and it happens outside the SQLite transaction.

## Summary table

| | Knock | Courier | Novu Cloud | Novu self-hosted | SuprSend | MagicBell | Engagespot | In-house |
|---|---|---|---|---|---|---|---|---|
| React feed package | `@knocklabs/react` 0.15.1 | `@trycourier/courier-react` 9.3.5 | `@novu/react` 3.19.2 | same as Cloud | `@suprsend/react` 1.5.0 | `@magicbell/react` 1.14.0 | `@engagespot/react-component` 3.0.1 | build it |
| React 19 in peerDeps | yes (`^17‖^18‖^19`) | yes (`>=18`) | yes (`^18‖^19`) | yes | not excluded (`>=16.8`) | no peerDeps declared | not excluded (`>=16.8.3`) | n/a |
| SSR | client-only (`"use client"`) | client-only (Web Components) | server export is a stub; client-only | same | not documented | client-only (`"use client"`) | not documented | server-rendered by the loader |
| Real-time | websocket (Phoenix) | websocket | socket.io | own WS service | socket.io | websocket | socket.io | polling, revalidation or SSE (build) |
| Preferences | workflow, category, channel; tenant defaults on Enterprise only | topics × channel; tenants (pricing lists multi-tenant as Enterprise) | workflow × channel, global, per context/tenant | same | category × channel; per tenant as add-on or Enterprise | category × channel; topic scoping not confirmed | category × channel; no tenant scoping | any model (build) |
| Digests and batching | batch step; recurring digests are your job | topic digests and batch node (pricing: Enterprise) | digest and throttle steps (windows capped by plan) | yes | batch and digest (Business plan) | none documented | batch, fixed window only | build, and it needs a scheduler |
| Postmark | yes | yes | yes | yes | yes | **no** (SMTP integration only, unverified) | yes | already in place |
| Node SDK | `@knocklabs/node` 1.41.1 | `@trycourier/courier` 10.0.0 | `@novu/api` 3.19.1 (+ optional `@novu/framework` bridge) | same | `@suprsend/node-sdk` 1.15.1 | `magicbell-js` 1.8.0 | `@engagespot/node` 1.7.0 | Drizzle + `sendEmail` |
| Idempotency on trigger | `Idempotency-Key`, 24h | `Idempotency-Key`, 25h (up to 1y) | `Idempotency-Key`, enabled by support; plus `transactionId` | same | `idempotency_key`, 24h | `Idempotency-Key`, 24h | not documented | unique key in SQLite (build) |
| Provider-send retries | 8 retries over 30 min | about 24h, then failover | **none** (single attempt) | same | not documented | not documented | not documented | build |
| Test mode | environments, `sandbox_mode`, CLI | Test environment, draft keys | Dev environment, `novu dev` tunnel, demo providers | local stack | Sandbox/Staging workspaces, Test Mode | none (separate project) | Dev environment | `.outbox/` + test DB |
| Free tier | 10k messages/mo | 10k sends/mo | 10k workflow runs/mo | free software, own infra | 10k notifications/mo | 1k deliveries/mo | unverifiable | none |
| First paid tier | $250/mo, 50k | $0.005/send | from $30/mo, 30k | infra cost | $100/mo, 50k | $249/mo, 50k | unverifiable | none |
| Metered unit | message (user × channel) | send (template × recipient, all channels count once) | workflow run per subscriber | none | notification (user × channel) | delivery (user × channel) | unverifiable | none |
| EU region | not yet ("by end of 2026") | yes (Business+) | yes (Frankfurt, all plans) | wherever you host | yes (plan unclear) | none documented | yes | wherever `data.db` lives |
| Self-host | none found | no | n/a | MIT core + proprietary EE parts | Enterprise only (K8s) | no | not mentioned | n/a |

## Knock

- **Feed:**
  - `@knocklabs/react` 0.15.1 offers `KnockProvider`, `KnockFeedProvider`, `NotificationIconButton`, `NotificationFeedPopover` and `NotificationFeed` (https://docs.knock.app/in-app-ui/react/feed).
  - Peer `react` is `^17 || ^18 || ^19`. The dist begins with `"use client"` *(source)*, so it renders on the client only. The docs don't discuss SSR.
  - Real-time runs over a Phoenix websocket.
  - Headless hooks: `useKnockClient`, `useNotifications`, `useNotificationStore` (https://docs.knock.app/in-app-ui/react/headless/feed).
  - Production needs "enhanced security" with a signed `userToken` minted on our server.
- **Preferences:**
  - A PreferenceSet holds `workflows`, `categories`, `channel_types` and `channels`. Unset keys default to true, and every applicable key must be true for a message to send (https://docs.knock.app/preferences/overview).
  - Defaults fall back from recipient, to tenant, to environment.
  - Tenant-level defaults and preferences are Enterprise only (https://docs.knock.app/manage-your-account/knock-plans).
  - The hosted preference center supports only the `default` set. A custom center can be built with `usePreferences`, and there is no prebuilt React component (https://docs.knock.app/preferences/custom-preference-center).
  - Objects, for example a course, can fan a workflow out to their subscribers. Objects do not yet support in-app feeds (https://docs.knock.app/concepts/objects).
- **Digests and batching:**
  - The batch step takes a per-recipient or Liquid batch key. Windows can be fixed, dynamic, relative or sliding, with a max of 2 to 1000 activities and batches open at most 90 days.
  - Templates see 10 activities; more is Enterprise only.
  - The docs say a batch is not a recurring digest. For daily or weekly digests your own system supplies the events (https://docs.knock.app/designing-workflows/batch-function).
- **Email:**
  - Postmark is supported, using the server API key and From address set per environment. It uses the `outbound` stream unless overridden, and a Postmark webhook reports delivery status (https://docs.knock.app/integrations/email/postmark).
  - Templates use a visual editor plus Liquid, with layouts and MJML.
- **Server SDK:**
  - `@knocklabs/node` 1.41.1 needs Node 20+. `workflows.trigger(key, { recipients, data, tenant, actor, cancellation_key })` sends `POST /v1/workflows/{key}/trigger`.
  - "All workflow runs are executed asynchronously" (https://docs.knock.app/api-reference/workflows/trigger).
  - A trigger takes up to 1000 recipients.
- **User sync:** recipients can be identified inline by passing objects rather than IDs in the trigger, or ahead of time through the identify and bulk-identify endpoints (https://docs.knock.app/managing-recipients/identifying-recipients).
- **Idempotency and retries:**
  - The `Idempotency-Key` header (up to 255 characters) works on trigger only. Keys last 24h and only 2xx responses are cached (https://docs.knock.app/api-reference/overview/idempotent-requests).
  - The SDK retries twice on connection errors, 408, 409, 429 and 5xx.
  - Delivery is retried up to 8 times over 30 minutes with backoff (https://docs.knock.app/send-notifications/delivering-notifications).
- **Dev and test:**
  - Environments (Development, Production and custom) have isolated data and keys, and changes are committed and promoted (https://docs.knock.app/concepts/environments).
  - `settings.sandbox_mode: true` generates messages without delivering them, but in-app is excluded. `skip_delay` skips delay steps (https://docs.knock.app/send-notifications/testing-workflows).
  - `@knocklabs/cli` 1.6.2 can pull and push workflows as files in `.knock/` (https://docs.knock.app/cli/overview).
  - There is no local emulator.
- **Pricing** (https://knock.app/pricing):
  - Free covers 10k messages a month and is not hard-capped.
  - Starter is $250/mo including 50k, then $0.005 per message.
  - A message is one user on one channel, so email plus in-app counts as 2. Failed sends are not billed.
  - Logs are kept 30 days on Free and Starter.
- **Lock-in and residency:**
  - There is no EU region yet: "coming soon… by the end of 2026" (knock-plans page).
  - Data warehouse export is Enterprise only. Workflows can live as code through the CLI and Management API.
  - No self-host option was found.

## Courier

- **Feed:**
  - `@trycourier/courier-react` 9.3.5 offers `CourierInbox`, `CourierInboxPopupMenu`, `CourierToast` and `CourierPreferences`, plus the `useCourier()` hook for headless use. Peer `react` is `>=18`.
  - It is client-only: it wraps Web Components, and the docs say to add `'use client'` in Next.js (https://www.courier.com/docs/sdk-libraries/courier-react-web/).
  - Real-time runs over a websocket.
  - Our server mints a JWT and the client calls `signIn({ userId, jwt, tenantId })`.
- **Preferences:**
  - Subscription topics are `OPTED_IN`, `OPTED_OUT` or `REQUIRED`, and users can choose channels per topic (https://www.courier.com/docs/platform/preferences/preferences-overview).
  - Tenant defaults are inherited down a tenant hierarchy, and a user can hold per-tenant choices. `to.tenant_id` fans a send out to the tenant (https://www.courier.com/docs/platform/tenants/sending).
  - The pricing page lists "Multi-tenant support" under Enterprise. Exactly which tenant features that covers is *unverified*.
  - UI options: a hosted page, the `CourierPreferences` component, or the API.
- **Digests and batching:**
  - Topic digests run on schedules (daily, weekly and so on, in the user's timezone), and users can pick the schedule (https://www.courier.com/docs/guides/send-a-daily-digest).
  - A Batch node in Journeys releases on inactivity, max count or max wait (https://www.courier.com/docs/platform/automations/batching).
  - The pricing page lists "Digest and batching" under Enterprise, which the docs pages don't mention.
- **Email:**
  - Postmark is supported, with overrides for `MessageStream` and Postmark templates, and failover to a second provider (https://www.courier.com/docs/external-integrations/email/postmark).
  - Templates use the Elemental JSON designer or Handlebars, and can be exported to Git.
- **Server SDK:** `@trycourier/courier` 10.0.0 needs Node 20+. `send.message({ message: { to, template, data } })` returns a `requestId`, and `POST /send` accepts the message for asynchronous processing (https://www.courier.com/docs/reference/send/message).
- **User sync:**
  - You can send inline to `{ email }`, but then "there's nothing there for preferences to attach to".
  - Profiles are upserted separately. Inbox sign-in registers the user.
  - There is no endpoint to list or export all profiles (https://www.courier.com/docs/recipients/overview).
- **Idempotency and retries:**
  - The `Idempotency-Key` header lasts 25h by default and up to 1 year with `x-idempotency-expiration` (https://www.courier.com/docs/reference/idempotent-requests).
  - The SDK retries twice.
  - Delivery is retried for about 24h, then fails over to another provider or channel, or the message is marked UNDELIVERABLE (https://www.courier.com/docs/integrations/overview). The exact schedule is *unverified* because the docs are inconsistent.
- **Dev and test:**
  - Production and Test environments, up to 20 per workspace. Draft keys render unpublished templates.
  - The built-in test email provider delivers only to the signup address.
  - Test sends are billed like production sends (https://www.courier.com/docs/platform/workspaces/environments-api-keys).
  - `@trycourier/cli` 6.0.0 exists. There is no local emulator.
- **Pricing** (https://www.courier.com/pricing):
  - Developer is free for 10k sends a month.
  - Business is $0.005 per send from the first send.
  - A send is one template to one recipient, however many channels it uses.
  - Digest and batching, multi-tenant, custom environments and RBAC are listed under Enterprise.
- **Lock-in and residency:**
  - The EU datacenter is a separate console and API on Business and up, and US data can't be migrated to it (https://courier.com/docs/platform/workspaces/eu-datacenter).
  - There is "no self-hosted or on-premise option" (https://www.courier.com/docs/workspaces/security).
  - There is no bulk profile export. Templates export as JSON.

## Novu Cloud

- **Feed:**
  - `@novu/react` 3.19.2 (ISC license) offers `Inbox`, `Bell`, `Notifications`, `InboxContent` and `Subscription`. Peer `react` is `^18 || ^19` (https://docs.novu.co/platform/sdks/react.md).
  - **SSR** *(source)*: in Node, the package's non-browser export resolves to `dist/esm/server`, where `Inbox` renders only a detector and the other components return null. The code comment calls this a placeholder until SSR components exist (https://github.com/novuhq/novu/blob/next/packages/react/src/server/index.tsx). The UI renders on the client only and is built on Solid.js.
  - Real-time uses socket.io.
  - Headless: `NovuProvider`, `useNotifications`, `useCounts`, `usePreferences` (https://docs.novu.co/platform/inbox/headless-mode.md).
  - Production needs an HMAC `subscriberHash` computed on our server, plus a `contextHash` when contexts are used (https://docs.novu.co/platform/inbox/prepare-for-production.md).
- **Preferences:**
  - Layers: workflow channel defaults, subscriber global preferences, and subscriber per-workflow-per-channel preferences. The most specific layer wins. Critical workflows can't be opted out of (https://docs.novu.co/platform/concepts/preferences.md).
  - With a tenant context, preferences are stored per subscriber plus tenant.
  - Contexts also filter the Inbox by exact match, with up to 5 keys per trigger (https://docs.novu.co/platform/concepts/contexts.md).
  - Workflows are grouped by tags. The preference UI is inside `<Inbox/>`, or a standalone `Subscription` component, or headless.
- **Digests and batching:**
  - The digest step can be regular or scheduled, groups by subscriber plus one key, and runs in the subscriber's timezone (https://docs.novu.co/platform/workflow/add-and-configure-steps/configure-action-steps/digest.md).
  - There is also a throttle step.
  - Windows are capped by plan: Free 1 day, Pro 7 days. Team is listed as 30 days on the docs page and 90 days on the pricing page.
- **Email:**
  - Postmark is supported, using the server token and From address (https://docs.novu.co/platform/integrations/email/postmark.md).
  - Templates use block-based or HTML editors with layouts.
  - **Provider sends are attempted once and not retried**, even on 429 or 503 (https://docs.novu.co/platform/developer/delivery-retries.md).
- **Server SDK:**
  - `@novu/api` 3.19.1 is current. `@novu/node` is deprecated.
  - `novu.trigger({ workflowId, to, payload, transactionId, context })` sends `POST /v1/events/trigger`, which is acknowledged and then queued for Novu's workers (https://docs.novu.co/api-reference/events/trigger-event.md).
  - **Optional bridge model:** `@novu/framework` 2.14.0 defines workflows in code and serves them from a route in our app (GET to discover, POST to resolve step content).
    - Novu Cloud calls that route over public HTTPS with HMAC signatures, retrying 3 times with a 5s timeout. Our Node process therefore becomes part of the delivery path.
    - There are adapters for express, remix, next, hono and others, but none for react-router. Whether the Remix `loader`/`action` adapter works on React Router 8 is *unverified*.
    - Dashboard-only workflows avoid the bridge entirely.
- **User sync:** Novu "upserts subscriber details on every trigger". There are also create and bulk-import endpoints (500 at a time), and the Inbox creates unknown subscribers (https://docs.novu.co/platform/concepts/subscribers.md).
- **Idempotency:**
  - The `Idempotency-Key` header is "not enabled for all organizations. Contact support to enable it". An in-flight duplicate gets a 409.
  - `transactionId` deduplicates within the retention window (trigger-event page).
- **Dev and test:**
  - Development and Production environments. Custom environments need Team (https://docs.novu.co/platform/developer/environments.md).
  - `npx novu@latest dev` runs a local-mode dashboard with a tunnel to the local bridge (https://docs.novu.co/framework/studio.md).
  - Demo email and SMS providers handle 300 a month each, and demo email goes only to your own address.
  - No explicit test-mode switch was found.
- **Pricing** (https://novu.co/pricing, https://docs.novu.co/platform/account/billing.md):
  - Free covers 10k workflow runs a month and 5 workflows. Over the limit, triggers get a 402.
  - Pro is from $30/mo for 30k runs and 20 workflows, then $1.20 per 1k.
  - Team is from $250/mo.
  - Metering is one run per workflow per subscriber, whatever steps or channels it uses. Subscribers are unlimited.
  - Inbox retention is 30 days on Free and 90 on paid plans.
- **Lock-in and residency:**
  - US (Virginia) and EU (Frankfurt) on all plans. The account is bound to its region (https://docs.novu.co/platform/additional-resources/security.md).
  - No documented data export.

## Novu self-hosted (Community)

- **Infrastructure:**
  - API, Worker, WS and Dashboard services, plus MongoDB and Redis (two clusters recommended) and S3-compatible storage.
  - Sizing is about 4 vCPU and 8 GB on a single VM.
  - Docker Compose only, with no Helm chart (https://docs.novu.co/community/self-hosting-novu/overview.md, https://github.com/novuhq/novu/blob/next/docker/community/docker-compose.yml).
  - Whether Postgres is also needed is *unverified*.
- **Missing compared with Cloud** (https://docs.novu.co/community/self-hosted-and-novu-cloud.md):
  - Custom environments (self-host is capped at 2) and translations.
  - Removing Novu branding, Inbox snooze, and email activity tracking.
  - SSO, MFA and RBAC.
  - **Only 1 team member.**
- **Same as Cloud:** channels, workflows (code and GUI), digest, editors, the Inbox and preferences.
- **License:** the code is MIT except `enterprise/packages` (agents, ai, api, auth, billing, shared-services, translation), which is under a proprietary license (repo `LICENSE-MIT`, `LICENSE-ENTERPRISE`, `EE-PACKAGES-LICENSE`).
- **Delivery and integration:** the same single-attempt provider sends and the same React package as Cloud, with the Inbox's `apiUrl` and `socketUrl` pointed at our own services.
- **Fit with ADR 0006:** this adds a second stack (Mongo, Redis, worker) next to the single Node and SQLite process.

## SuprSend

- **Feed:**
  - `@suprsend/react` 1.5.0 (MIT) replaces the deprecated `@suprsend/react-inbox`. Peer `react` is `>=16.8`.
  - The docs don't cover SSR. The provider guards `useLayoutEffect` behind `typeof window` *(source)*, but its SSR behaviour is *unverified*.
  - Real-time uses socket.io.
  - Headless hooks: `useFeed`, `useFeedData`, `useAuthenticateUser` *(source)*.
  - Production needs an ES256 user JWT signed on our server. Enhanced security is off in Sandbox (https://docs.suprsend.com/docs/inbox-quick-start).
- **Preferences:**
  - Categories and sub-categories, each defaulting to On, Off or "Can't Unsubscribe". Users can opt out of channels per category or globally (https://docs.suprsend.com/docs/user-preferences.md).
  - Tenant defaults and per-tenant user preferences exist, and the feed is scoped by tenant. **Multi-tenancy is "available on enterprise plan and as add-on for business plan"** (https://docs.suprsend.com/docs/tenants.md).
  - The preference center can be hosted or embedded. The React version is headless hooks with no prebuilt component.
- **Digests and batching:**
  - The batch node supports fixed, dynamic or relative windows per `distinct_id` and batch key, keeping up to 100 events (https://docs.suprsend.com/docs/batch.md).
  - The digest node runs on a recurring schedule in the recipient's timezone (https://docs.suprsend.com/docs/digest.md).
  - Both are on the Business plan.
- **Email:**
  - Postmark is supported, using the server token, with a delivery-status webhook. A message-stream field isn't listed (https://docs.suprsend.com/docs/postmark.md).
  - Templates use drag-and-drop or HTML editors with Handlebars. A failed variable render discards the email.
- **Server SDK:**
  - `@suprsend/node-sdk` 1.15.1: `workflows.trigger(new WorkflowTriggerRequest(body, { tenant_id, idempotency_key }))` (https://docs.suprsend.com/docs/trigger-workflow.md).
  - Asynchronous processing and the HTTP status returned are *unverified*.
  - There is no bridge model; workflows live on SuprSend's side.
- **User sync:** recipients are upserted from the trigger, with `$skip_create` and `is_transient` available as options. There is also an explicit upsert (https://docs.suprsend.com/docs/users.md).
- **Idempotency and retries:**
  - `idempotency_key` deduplicates for 24h and is up to 255 characters (https://docs.suprsend.com/reference/idempotent-requests.md).
  - The retry policy for vendor sends is *unverified*.
- **Dev and test:**
  - Sandbox, Staging and Production workspaces.
  - In Sandbox, email goes only to 5 verified addresses.
  - Test Mode, in Staging and custom workspaces, delivers only to internal testers.
  - The CLI pulls and pushes workflows and templates (https://docs.suprsend.com/docs/workspaces.md).
- **Pricing** (https://www.suprsend.com/pricing):
  - Free covers 10k notifications a month, with SuprSend branding in the feed.
  - Essentials is $100/mo for 50k, then $2 per 1k.
  - Business is $250/mo for 50k, then $5 per 1k, and adds preferences, batching and digest.
  - A notification is one user on one channel. A batched or digested notification counts once.
- **Lock-in and residency:**
  - "US or EU data residency" (https://www.suprsend.com/enterprise). Which plan includes the EU is *unverified*.
  - Self-host or BYOC is Enterprise only and needs Kubernetes, Postgres, ClickHouse, Redis and NATS (https://docs.suprsend.com/docs/self-hosted/introduction.md).
  - S3 export is available.

## MagicBell

- **Feed:**
  - `@magicbell/react` 1.14.0 offers Inbox, FloatingInbox, UserPreferences and ToastContainer (https://www.magicbell.com/docs/libraries/magicbell-react).
  - **It declares no peerDependencies**, so React 19 support isn't stated. The dist starts with `"use client"`.
  - Real-time runs over a websocket.
  - Headless: `@magicbell/react-headless` 5.5.1 (peer `react >=18.3.1`).
  - The browser authenticates with a user JWT signed by our server.
- **Preferences:** set per category × channel. Broadcasts carry `category` and `topic`, but the v2 API has no topic-subscription endpoint, so per-course preferences are *unverified*.
- **Digests and batching:** none documented. Workflow steps are broadcast, pause, wait and abort.
- **Email:** **Postmark is not a supported provider.** The supported list is Mailgun, SendGrid, Ping, SES and SMTP (https://magicbell.com/docs/email/3rd-party-email-providers). Using Postmark's SMTP relay through the SMTP integration is *unverified*.
- **Server SDK:** `magicbell-js` 1.8.0 `createBroadcast()` sends `POST /v2/broadcasts` to up to 1000 recipients. The broadcast is queued and processed on MagicBell's side.
- **User sync:** users are upserted on external_id or email (https://www.magicbell.com/docs/primitive/user).
- **Idempotency:** the `Idempotency-Key` header lasts 24h. The rate limit is 500 requests/min per IP (https://www.magicbell.com/docs/api).
- **Dev and test:** none documented. A separate project would act as an environment.
- **Pricing** (https://www.magicbell.com/pricing): Builder is free for 1k deliveries a month. Startup is $249/mo for 50k, then $0.0025 per delivery.
- **Lock-in and residency:** no EU region is documented, there is no self-host, and the list endpoints are the only export path.

## Engagespot (included as an "other"; viability is in doubt)

- **Status:** on 2026-11-14, **engagespot.co returned a "Site Not Found" page, including `/pricing`**. The docs and API still respond. The last npm publish was 2025-05 and the last GitHub push 2025-01.
- **Feed:** `@engagespot/react-component` 3.0.1 (peer `react >=16.8.3`, uses styled-components) and `@engagespot/react-hooks`. Real-time uses socket.io. The docs don't cover SSR.
- **Preferences:** category × channel, with no tenant scoping (https://docs.engagespot.co/docs/features/preference/what-are-preferences).
- **Digests and batching:** a batch step with a fixed window only.
- **Email:** Postmark is supported (https://docs.engagespot.co/docs/features/channels/email/postmark/).
- **Server SDK:** `@engagespot/node` 1.7.0 `client.send(...)`, with `sendAt` and `cancellationKey`.
- **User sync:** upsert up front. Sends to unknown users are discarded.
- **Idempotency and retries:** neither is documented.
- **Regions:** US and EU.
- **Pricing:** cannot be verified from a primary source.

## Others looked at and left out of the table

- **OneSignal:** web in-app messages are not supported ("No"; mobile only) and it has no persistent inbox (https://documentation.onesignal.com/docs/en/in-app-messages-setup). It covers web push only.
- **In-process OSS:**
  - `notifme-sdk` is a multi-channel sender with no in-app feed and no Postmark provider.
  - `@basaltkit/notifications-sqlite` was created 2026-08 and gets about 10 downloads a week, so it is immature.
  - No established in-process in-app feed library was found.

## In-house baseline

What building it in this codebase would involve, described against the current architecture.

- **Storage:**
  - A `notifications` table in `data.db`: user, optional course, type, payload JSON, `readAt`, `createdAt`, and a unique dedupe key.
  - A preferences table keyed by user, optional course, event type and channel.
  - Both are migrated through Drizzle (`database-migrations` skill).
- **Delivery from the action:**
  - The action inserts the notification rows synchronously inside the same `better-sqlite3` transaction as the change that caused them, so the in-app record is atomic with the domain write.
  - Email is then sent with `await sendEmail(...)` after commit. Because nothing runs the send apart from the request, a failed send needs a recorded status (for example `emailStatus`) and something to retry it.
  - With no worker, that something is either an in-process timer in the single Node process, which ADR 0006 allows because there is only one process, or a sweep run on later requests.
- **Feed:**
  - A loader reads the table, so the feed **server-renders** with the page, unlike every vendor component above, which renders on the client only.
  - Live updates have to be built, through polling or `useRevalidator`, or Server-Sent Events from a resource route.
  - Marking items read is an action.
- **Preferences:** any model, including per course, at the cost of building the UI and the resolution rules.
- **Digests and batching:** a scheduler has to be built: an in-process timer or cron, plus timezone handling and a lookup of what has already been sent. A process restart loses an in-memory timer, so schedule state would live in SQLite.
- **Email (Postmark facts relevant here):**
  - **Postmark does not support idempotency keys**, so duplicate protection has to live in our app (https://postmarkapp.com/support/article/what-is-an-idempotency-key).
  - The batch endpoint takes 500 messages per call and can return per-message errors inside an HTTP 200 (https://postmarkapp.com/developer/api/email-api).
  - No numeric rate limit is published; the API returns 429 (https://postmarkapp.com/developer/api/overview).
  - Sending to a suppressed address returns error 406. Suppressions are per stream (https://postmarkapp.com/developer/api/suppressions-api).
  - Broadcast streams need an unsubscribe link, and a subscription-change webhook exists (https://postmarkapp.com/message-streams). Postmark webhooks retry for about 50 minutes and are not HMAC-signed (https://postmarkapp.com/developer/webhooks/webhooks-overview).
  - `mailer.server.ts` currently sends `TextBody` only on the `outbound` stream. Postmark templates (`withTemplate`, `batchWithTemplates`) are available but not used (https://postmarkapp.com/developer/api/templates-api).
- **Dev and test:**
  - The existing `.outbox/` transport and a test SQLite DB already cover email without a network.
  - Postmark's `POSTMARK_API_TEST` token validates requests without delivering them (https://postmarkapp.com/developer/api/overview). Sandbox-mode servers still count toward monthly volume (https://postmarkapp.com/developer/user-guide/sandbox-mode).
- **Pricing:** no vendor fee. Postmark email volume is billed as it already is.
- **Lock-in and residency:** none beyond Postmark. Data stays in `data.db`, wherever the server runs.

## Facts to weigh, whichever option is chosen

These are observations, not rankings.

- Every vendor feed component is client-only. A server-rendered feed (unread count in the SSR HTML) means either a headless hook plus our own markup that hydrates later, or in-house.
- Every vendor trigger is one awaited HTTP call from the action. That call sits outside the SQLite transaction: either the domain write commits and the trigger fails, or the trigger has to be retried using the vendor's idempotency key. Novu's key has to be enabled by support, and Engagespot documents none.
- Per-course (tenant) preferences are plan-gated at Knock (Enterprise), Courier (Enterprise, per the pricing page) and SuprSend (Business add-on or Enterprise). They are included on all Novu plans and unconfirmed at MagicBell and Engagespot.
- Postmark reuse works with Knock, Courier, Novu, SuprSend and Engagespot, but not MagicBell.
- Vendor billing units differ. Knock, SuprSend and MagicBell count each user × channel. Courier counts one send whatever the channels. Novu counts one workflow run per subscriber.

## Not verified

- Behaviour of any vendor component under React Router 8 SSR (none were run).
- Whether the Novu Remix adapter works on React Router 8, how to send the idempotency header from `@novu/api`, the Team digest cap, and whether self-host needs Postgres.
- SuprSend's trigger async semantics, vendor retry policy and EU plan.
- Courier's mock keys, exact retry schedule, and the conflict between docs and pricing on Enterprise gating.
- MagicBell digests, topics, EU region and export.
- Engagespot's pricing and operating status.
- Knock's per-object user preferences, and how it behaves when triggering to an unidentified ID.
