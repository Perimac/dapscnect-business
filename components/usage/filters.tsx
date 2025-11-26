'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function UsageFilters({ onApply }: { onApply: (filters: { email: string; status: string }) => void }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('all');
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center">
      <Input placeholder="Filter by email" value={email} onChange={(e) => setEmail(e.target.value)} className="md:flex-1" />
      <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-11 rounded-2xl border border-slate-200 px-4 text-sm dark:border-slate-700">
        <option value="all">All statuses</option>
        <option value="success">Success</option>
        <option value="pending">Pending</option>
        <option value="not_found">Not found</option>
      </select>
      <Button onClick={() => onApply({ email, status })}>Apply</Button>
    </div>
  );
}
