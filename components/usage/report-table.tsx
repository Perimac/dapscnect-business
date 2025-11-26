'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface UsageRow {
  id: string;
  email: string;
  status: string;
  actor: string;
  createdAt: string;
}

async function fetchUsageTable() {
  const response = await apiClient.get('/usage/report');
  return (response.data?.data ?? []) as UsageRow[];
}

export function UsageReportTable() {
  const { data = [], isLoading } = useQuery({ queryKey: ['usage-report'], queryFn: fetchUsageTable, staleTime: 60_000 });
  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle>Detailed usage report</CardTitle>
        <Button variant="outline">Export CSV</Button>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
              <th className="pb-3">Date</th>
              <th className="pb-3">Email</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Actor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {isLoading && (
              <tr>
                <td colSpan={4} className="py-6 text-center text-slate-500">
                  Loading…
                </td>
              </tr>
            )}
            {!isLoading &&
              data.map((row) => (
                <tr key={row.id}>
                  <td className="py-3">{new Date(row.createdAt).toLocaleDateString()}</td>
                  <td className="py-3 font-medium">{row.email}</td>
                  <td className="py-3 capitalize">{row.status}</td>
                  <td className="py-3 text-slate-500">{row.actor}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
