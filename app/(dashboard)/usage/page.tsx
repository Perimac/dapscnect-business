'use client';

import { useState } from 'react';

import { UsageChart } from '@/components/dashboard/usage-chart';
import { UsageFilters } from '@/components/usage/filters';
import { UsageReportTable } from '@/components/usage/report-table';

export default function UsagePage() {
  const [filters, setFilters] = useState({ email: '', status: 'all' });
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Usage analytics</h1>
        <p className="text-sm text-slate-500">Monitor search patterns across your institution.</p>
      </div>

      <UsageFilters onApply={setFilters} />

      <UsageChart range="current_month" />

      <UsageReportTable key={`${filters.email}-${filters.status}`} />
    </div>
  );
}
