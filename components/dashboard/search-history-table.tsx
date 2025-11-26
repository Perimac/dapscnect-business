'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { maskEmail, formatUtcDate } from '@/lib/utils';

interface HistoryItem {
  id: string;
  email: string;
  status: 'success' | 'not_found' | 'pending';
  createdAt: string;
  actor: string;
}

async function fetchHistory(limit = 20) {
  const response = await apiClient.get(`/search/history?limit=${limit}`);
  return (response.data?.data ?? []) as HistoryItem[];
}

const statusTone: Record<HistoryItem['status'], 'success' | 'warning' | 'destructive'> = {
  success: 'success',
  pending: 'warning',
  not_found: 'destructive'
};

export function SearchHistoryTable() {
  const { data = [], isLoading } = useQuery({ queryKey: ['search-history'], queryFn: () => fetchHistory(20), staleTime: 60_000 });
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent searches</CardTitle>
        <CardDescription>Last 20 lookup attempts across your institution.</CardDescription>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
              <th className="pb-3">Timestamp</th>
              <th className="pb-3">Email</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Searched by</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {isLoading && (
              <tr>
                <td colSpan={4} className="py-6 text-center text-slate-500">
                  Loading history…
                </td>
              </tr>
            )}
            {!isLoading &&
              data.map((item) => (
                <tr key={item.id} className="text-slate-700 dark:text-slate-200">
                  <td className="py-3 text-sm">{formatUtcDate(item.createdAt)}</td>
                  <td className="py-3 font-medium">{maskEmail(item.email)}</td>
                  <td className="py-3">
                    <Badge variant={statusTone[item.status]} className="capitalize">
                      {item.status.replace('_', ' ')}
                    </Badge>
                  </td>
                  <td className="py-3 text-sm text-slate-500">{item.actor}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
