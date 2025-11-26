# Dapscnect Institutional Portal

Enterprise-grade Next.js portal for regulated institutions to search client KYC data, monitor usage, and manage billing/subscriptions.

## Tech Stack
- Next.js 14 (App Router), React 18, TypeScript
- Tailwind CSS + shadcn-inspired UI primitives
- TanStack Query + Axios for API data
- Zustand for persistent auth state
- Stripe (expected) for billing + overage (integrated via API placeholders)
- Vitest, Storybook scaffolding ready

## Getting Started
```bash
pnpm install # or npm/yarn
cp .env.example .env.local # populate API base URL
pnpm dev
```

### Environment Variables
```
NEXT_PUBLIC_API_BASE_URL=https://dapscnect-backend-staging-b243.up.railway.app/api/v1
```

## Key Features
- Marketing site + registration wizard with progress tracking
- Credential login wired to `/user/login` with local session persistence
- Dashboard with quota alerts, usage chart, history table, and quick actions
- Search workflow hitting `/user/kyc/progress`, showing dossier and exports
- Billing surface with plan cards, Stripe portal CTA, invoice list, overage messaging
- Usage analytics filters, reports, and exports
- Notification center, settings (profile, security, notifications, webhooks), and team management table

## Testing & Quality
- `pnpm test` to run Vitest (placeholder specs to add)
- ESLint + Prettier ready via Next defaults
- Storybook configured for component documentation (add stories under `stories/`)

## Next Steps
- Connect API endpoints with real backend responses + auth headers
- Replace placeholder data with server-driven props via TanStack Query
- Add charts/report exports + Stripe integration flows
- Expand test coverage + Storybook stories
