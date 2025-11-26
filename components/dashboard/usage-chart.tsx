'use client';

import { useState, useMemo, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface UsagePoint {
  date: string;
  searches: number;
}

async function fetchUsage(range: string) {
  const response = await apiClient.get(`/analytics/usage?period=${range}`);
  return (response.data?.data ?? []) as UsagePoint[];
}

const RANGE_OPTIONS: Record<string, string> = {
  '7d': 'Last 7 days',
  '30d': 'Last 30 days',
  '90d': 'Last 90 days'
};

export function UsageChart({ initialRange = '30d' }: { initialRange?: keyof typeof RANGE_OPTIONS }) {
  const [range, setRange] = useState<keyof typeof RANGE_OPTIONS>(initialRange);
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);
  const { data = [], isLoading } = useQuery({ queryKey: ['usage', range], queryFn: () => fetchUsage(range), staleTime: 30_000 });
  const totals = useMemo(() => {
    if (!data.length) return { total: 0, avg: 0 };
    const total = data.reduce((sum, point) => sum + point.searches, 0);
    return { total, avg: Math.round(total / data.length) };
  }, [data]);
  return (
    <Card>
      <CardHeader className="gap-4">
        <div>
          <CardTitle>Usage trends</CardTitle>
          <CardDescription>Search volume across periods.</CardDescription>
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.entries(RANGE_OPTIONS).map(([value, label]) => (
            <Button key={value} size="sm" variant={range === value ? 'default' : 'outline'} onClick={() => setRange(value as keyof typeof RANGE_OPTIONS)}>
              {label}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-6 text-sm text-slate-500">
          <div>
            <p className="uppercase tracking-wide text-xs text-slate-400">Total searches</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-white">{totals.total}</p>
          </div>
          <div>
            <p className="uppercase tracking-wide text-xs text-slate-400">Avg per day</p>
            <p className="text-2xl font-semibold text-slate-900 dark:text-white">{totals.avg}</p>
          </div>
        </div>
        <div className="h-64">
          {isLoading || !isMounted ? (
            <div className="h-full animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="usage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#211C6A" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#211C6A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid #e2e8f0' }} />
              <Area type="monotone" dataKey="searches" stroke="#211C6A" fillOpacity={1} fill="url(#usage)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
