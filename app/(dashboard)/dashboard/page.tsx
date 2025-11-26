'use client';

import { ArrowUpRight } from 'lucide-react';

import { AlertBanner } from '@/components/dashboard/alert-banner';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuota } from '@/hooks/use-quota';

export default function DashboardPage() {
  const quota = useQuota();
  const alerts = [] as { tone: 'warning' | 'danger'; message: string }[];
  if (quota.isNearLimit) {
    alerts.push({ tone: 'warning', message: "You've used 80% of your plan. Enable overage or upgrade to keep searching." });
  }
  if (quota.isOverLimit) {
    alerts.push({ tone: 'danger', message: 'Search limit reached. Billing portal requires attention.' });
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Welcome back</p>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Usage overview</h1>
        </div>
      </div>

      {alerts.map((alert, index) => (
        <AlertBanner key={index} tone={alert.tone} message={alert.message} action={<Button variant="outline">Upgrade plan</Button>} />
      ))}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Searches this period" value={`${quota.used} / ${quota.limit}`} helper="Tracked in real time" />
        <StatCard label="Plan" value={quota.plan.toUpperCase()} helper="Next billing May 1" />
        <StatCard label="Remaining" value={`${Math.max(quota.limit - quota.used, 0)}`} helper="Searches left" tone={quota.isNearLimit ? 'warning' : 'default'} />
        <StatCard label="Overage" value="GH₵2.50" helper="Per search after limit" />
      </div>


      <Card>
        <CardHeader>
          <CardTitle>Quick actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            ['Run new search', '/search'],
            ['Upgrade plan', '/billing'],
            ['Invite teammate', '/settings#team'],
            ['Download usage report', '/usage']
          ].map(([label, href]) => (
            <Button key={label} variant="outline" className="w-full justify-between" asChild>
              <a href={href}>
                {label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
