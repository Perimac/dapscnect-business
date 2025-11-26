'use client';

import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight } from 'lucide-react';

import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { maskEmail, formatUtcDate } from '@/lib/utils';

interface HistoryItem {
  id: string;
  email: string;
  status: 'success' | 'not_found' | 'pending';
  createdAt: string;
  actor: string;
}

async function fetchHistory(limit = 5) {
  const response = await apiClient.get(`/search/history?limit=${limit}`);
  return (response.data?.data ?? []) as HistoryItem[];
}

const statusTone: Record<HistoryItem['status'], 'success' | 'warning' | 'destructive'> = {
  success: 'success',
  pending: 'warning',
  not_found: 'destructive'
};

export function RecentSearchesCard() {
  const { data = [], isLoading } = useQuery({ queryKey: ['recent-searches'], queryFn: () => fetchHistory(5), staleTime: 60_000 });
  return (
    <Card className="h-full">
      <CardHeader className="flex items-center justify-between">
        <div>
          <CardTitle>Recent searches</CardTitle>
          <CardDescription>Most recent lookup attempts.</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <a href="/search" className="gap-2">
            View all
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading && <div className="h-24 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />}
        {!isLoading && data.length === 0 && <p className="text-sm text-slate-500">No searches recorded yet.</p>}
        {!isLoading &&
          data.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
              <div className="flex items-center justify-between text-sm">
                <p className="font-semibold text-slate-900 dark:text-white">{maskEmail(item.email)}</p>
                <Badge variant={statusTone[item.status]} className="capitalize">
                  {item.status.replace('_', ' ')}
                </Badge>
              </div>
              <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">{formatUtcDate(item.createdAt)}</p>
              <p className="text-sm text-slate-500">By {item.actor}</p>
            </div>
          ))}
      </CardContent>
    </Card>
  );
}
