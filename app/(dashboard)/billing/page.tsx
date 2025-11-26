import { CreditCard, DollarSign } from 'lucide-react';

import { PlanCard } from '@/components/billing/plan-card';
import { InvoiceList } from '@/components/billing/invoice-list';
import { UsageSummary } from '@/components/billing/usage-summary';
import { FadeIn } from '@/components/motion/fade-in';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const plans = [
  { name: 'Starter', price: 'GH₵199/mo', quota: '100 searches', features: ['Summary fields', 'Email alerts'] },
  { name: 'Professional', price: 'GH₵499/mo', quota: '500 searches', features: ['Full dossier', 'Usage exports'], highlight: true },
  { name: 'Enterprise', price: 'GH₵1,999/mo', quota: '2,000 searches', features: ['Webhook access', 'Priority support'] }
];

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <FadeIn className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Billing & usage</p>
          <h1 className="text-2xl font-semibold">Subscription</h1>
        </div>
        <Button className="gap-2" variant="outline">
          <CreditCard className="h-4 w-4" /> Open Stripe portal
        </Button>
      </FadeIn>

      <UsageSummary />

      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.name} {...plan} />
        ))}
      </div>

      <FadeIn>
        <Card>
          <CardHeader>
            <CardTitle>Overage strategy</CardTitle>
            <CardDescription>Decide whether to charge per extra search.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-100 p-4 text-sm dark:border-slate-800">
              <DollarSign className="h-5 w-5 text-brand" />
              Additional searches cost GH₵2.50 each. Toggle overage control in Stripe Billing Portal.
            </div>
            <Button variant="outline">Configure overage limits</Button>
          </CardContent>
        </Card>
      </FadeIn>

      <FadeIn delay={0.1}>
        <InvoiceList />
      </FadeIn>
    </div>
  );
}
