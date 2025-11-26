You are a senior TypeScript/React engineer. Build a production-ready institutional portal that lets regulated partners (banks, insurers, etc.) search for client KYC records through a secure API and enforces billing limits. Follow the instructions below exactly.

## Business Goal
- Deliver a multi-tenant portal where vetted institutions authenticate, search clients by email, and view/respond to KYC data pulled from an existing backend.
- Monetize via predefined subscription tiers plus per-search overage billing. Plans gate both request counts and the fields that can be viewed.
- Enforce compliance: no local persistence beyond browser storage; all data and state live in existing backend APIs.

## Tech Stack Requirements
- Framework: Next.js 14+ (App Router) with React 18 and TypeScript.
- Styling/UI: Tailwind CSS + shadcn/ui component library. Maintain a banking-grade design system (light/dark mode, focus states, accessible contrasts).
- State & Data: React Query (TanStack) for server cache; Zustand + React Context for auth/session state; Axios with interceptors for API access.
- Auth: NextAuth.js with JWT strategy (tokens supplied by backend API). Tokens must live in httpOnly cookies. Respect backend-driven roles (super admin, institution admin, institution user, finance admin).
- Payments: Stripe subscriptions for plans + metered usage tracking. Integrate Stripe Billing Portal for self-serve management.
- Tooling: ESLint, Prettier, testing via Vitest/React Testing Library, Storybook coverage for key components.

## API Contracts
Base URL: `https://dapscnect-backend-staging-b243.up.railway.app/api/v1`

Key endpoints (interact via Axios service with typed DTOs):
- `POST /institutions/register` – multi-step institution onboarding.
- `POST /auth/login` / `POST /auth/logout` – standard email+password auth, returns JWT + institution metadata.
- `POST /auth/forgot-password`, `POST /auth/reset-password`.
- `GET /dashboard/stats` – counts, usage, plan metadata.
- `GET /analytics/usage?period=current_month` – data for charts.
- `GET /search/history?limit={n}` – previous searches per user/institution.
- `POST /user/kyc/progress` – main search endpoint; accepts `{ email }` plus Authorization header.
- `GET /search/{id}` – fetch stored search results for re-opening.
- `POST /billing/checkout-session` – start Stripe checkout for upgrades.
- `GET /billing/subscription` / `PATCH /billing/subscription` – plan info and changes.
- `GET /billing/invoices` – list and download invoices.
- `GET /notifications`, `PATCH /notifications/{id}` – notification center.
- `GET /team/members`, `POST /team/members`, `PATCH /team/members/{id}`, `DELETE /team/members/{id}` – invitations + RBAC.
- `GET /audit/logs` – paginated audit trail.
- `GET /settings/profile`, `PATCH /settings/profile`, `PATCH /settings/security`.

Assume all endpoints already exist; implement proper error handling, optimistic updates where safe, and automatic token refresh logic.

## Monetization Model (must be implemented)
- **Starter** – GH₵199/mo, 100 searches/month, limited client summary fields.
- **Professional** – GH₵499/mo, 500 searches/month, unlocks full client detail view.
- **Enterprise** – GH₵1,999/mo, 2,000 searches/month, full detail + API/webhook management + priority support.
- **Overage** – GH₵2.50 per search beyond quota (metered usage via Stripe). Block new searches once outstanding overage is unpaid.
- Show quota progress everywhere (dashboard cards, search page banner, header badge). Warn at 80%, block at 100% unless overage enabled.

## Core Modules & UX
### 1. Public Marketing + Registration
- Landing hero, plan comparison, feature highlights, FAQs, testimonial slider, compliance badges.
- CTA drives institutions into a four-step registration wizard (institution info, primary contact, billing, compliance docs upload). Persist progress locally with optimistic validation before hitting `POST /institutions/register`.
- After submission, display a “Pending Review” status page that polls approval every 30 s.

### 2. Authentication
- Email/password login flowing through NextAuth custom credentials provider hitting `/auth/login`.
- Support remember-me, MFA prompts if backend flags `mfa_required`, password-reset flow, enforced logout on token expiry.
- Use middleware to protect `/dashboard`, `/search`, `/billing`, etc. Unauthorized roles never see restricted navigation.

### 3. Main Dashboard
- Stats row: `searches_used`, `remaining`, `plan_name`, `next_billing_date`.
- Usage visualization: React chart (line or bar) using `/analytics/usage` data with range selector (current month, last month, trailing 12 months).
- Recent searches table (last 20) with re-open action.
- Alert banners triggered by usage thresholds, billing failures, pending compliance tasks, or expired plans.
- Quick actions: New Search, Upgrade Plan, Invite Team Member, View Usage Report.

### 4. Search Experience
- `/search` page centers an email input (format validation, debounce, clipboard paste handling), shows last 10 searches dropdown, and surfaces quota info.
- When searching, call `POST /user/kyc/progress`; show skeleton cards while fetching. Handle states: success, client not found, pending verification, limit exceeded.
- Respect plan gating: Starter shows summary fields only; higher tiers unlock sections via feature flags from API response.
- Persist each search to history and allow download/export (PDF, CSV, JSON). Provide timeline view, risk score gauge, document previews, compliance checklist, audit metadata, and CTA buttons for follow-up (e.g., “Request Updated KYC Docs”).

### 5. Billing & Subscription Management
- Dedicated `/billing` area with current plan, quota usage, upcoming invoice, saved payment methods, invoice list, plan comparison table, and upgrade/downgrade flows.
- Connect to Stripe Checkout & Billing Portal for plan changes. Professional/Enterprise can toggle overage support. Starter upsell surfaces at limit.
- Show proration details, confirmation modals, and integrate dunning states (payment_failed, payment_past_due).

### 6. Usage Analytics & Reporting
- `/usage` route with filters (date range, user filter, result status). Charts + tabular view with export and scheduled report configuration.
- Provide downloadable weekly/monthly reports (PDF/CSV) triggered via backend job endpoint.

### 7. Notifications & Activity
- Global bell icon with unread badge. Notification center supports categories (system, billing, compliance) and bulk actions.
- Real-time (or near real-time) updates via SSE/WebSocket abstraction if backend sends events; fallback to polling.
- Audit log page with filters (user, action, status, date). Provide CSV export for compliance reviews.

### 8. Team & Role Management
- Institution admins invite teammates via email; backend sends enrollment links. UI handles pending invites, role changes, deactivation/reactivation, and seat limits per plan.
- Role-based feature toggles: institution users cannot access billing, finance admins manage invoices but cannot run searches, etc.

### 9. Settings
- Account-wide settings: branding (logo, accent color), notification preferences, default export format, data retention toggles, webhook configuration (Enterprise).
- User profile settings: personal info, avatar upload, password change, 2FA toggle, language, timezone.
- Security center: active sessions listing, session revocation, API key rotation (Enterprise).

### 10. Responsive Design & Accessibility
- Mobile-first layout: collapsible sidebar, sticky headers, gesture-friendly controls, table-to-card transforms. Tablet uses adaptive split views; desktop exposes full multi-column layout.
- Adhere to WCAG 2.1 AA, provide keyboard navigation, skip links, ARIA labels, and high-contrast themes.

### 11. Performance & Reliability
- Implement granular React Query caches with tuned `staleTime` values (session 5 min, usage stats 30 s, history 1 min, plans 1 h).
- Use optimistic updates where safe (notification read states), skeletons for loading, error boundaries per route, retry logic with exponential backoff for transient failures.
- Lazy-load heavy components (charts, editors), memoize expensive render paths, and leverage Next.js route-based code splitting.

### 12. Security & Compliance
- Enforce HTTPS-only cookies, CSRF protection, strict Content Security Policy, and secure file uploads (virus scan hook, size limits).
- Log all sensitive actions to audit trail; expose download of signed audit packages.
- Provide session timeout + re-auth gate for billing actions. Never log PII in client console.

## Deliverables
- Fully wired Next.js app with all routes, components, hooks, services, and tests.
- Reusable UI primitives documented in Storybook.
- Integration tests covering auth, search, billing, and usage flows.
- Deployment-ready configuration (Env var documentation, CI workflow hint).

Build with enterprise polish, document assumptions inline, and keep the prompt focused on API integration rather than spinning up custom backend logic.
