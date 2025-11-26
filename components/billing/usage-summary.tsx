'use client';

import { motion } from 'framer-motion';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useQuota } from '@/hooks/use-quota';

export function UsageSummary() {
  const quota = useQuota();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Quota overview</CardTitle>
          <CardDescription>Monitor plan usage and overage costs.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <p>Plan: {quota.plan}</p>
            <p>
              {quota.used}/{quota.limit} searches
            </p>
          </div>
          <Progress value={quota.percent} />
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900/50 dark:text-slate-300">
            {quota.isOverLimit ? 'Overage billing enabled. Each extra search: GH₵2.50.' : 'Enable overage billing to continue searching after hitting 100%.'}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
