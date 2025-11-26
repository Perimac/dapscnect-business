'use client';

import { useEffect } from 'react';

import { useAuthStore } from '@/store/auth-store';
import { useQuotaStore } from '@/store/quota-store';

const PLAN_LIMITS: Record<string, { label: 'starter' | 'professional' | 'enterprise'; limit: number }> = {
  free: { label: 'starter', limit: 100 },
  starter: { label: 'starter', limit: 100 },
  professional: { label: 'professional', limit: 500 },
  enterprise: { label: 'enterprise', limit: 2000 }
};

export function useQuota() {
  const user = useAuthStore((state) => state.user);
  const used = useQuotaStore((state) => state.used);
  const setUsed = useQuotaStore((state) => state.setUsed);

  const normalizedPlan = user?.subscription?.subcription_name?.toLowerCase() ?? 'starter';
  const planInfo = PLAN_LIMITS[normalizedPlan] ?? { label: 'starter', limit: 100 };

  useEffect(() => {
    if (used > planInfo.limit) {
      setUsed(planInfo.limit);
    }
  }, [planInfo.limit, setUsed, used]);

  const percent = planInfo.limit ? Math.min(100, Math.round((used / planInfo.limit) * 100)) : 0;
  const remaining = Math.max(planInfo.limit - used, 0);

  return {
    plan: planInfo.label,
    used,
    limit: planInfo.limit,
    remaining,
    percent,
    isNearLimit: percent >= 80 && percent < 100,
    isOverLimit: used >= planInfo.limit
  } as const;
}
