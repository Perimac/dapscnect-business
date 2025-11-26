import { ReactNode } from 'react';
import { Card } from '@/components/ui/card';

interface StatCardProps {
  label: string;
  value: string;
  helper?: string;
  icon?: ReactNode;
  tone?: 'default' | 'warning' | 'danger';
}

const toneClasses: Record<NonNullable<StatCardProps['tone']>, string> = {
  default: 'bg-slate-900 text-white dark:bg-slate-900',
  warning: 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-100',
  danger: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-50'
};

export function StatCard({ label, value, helper, icon, tone = 'default' }: StatCardProps) {
  return (
    <Card className="space-y-3 rounded-3xl bg-white p-6 dark:bg-slate-900">
      <div className="flex items-center justify-between text-sm text-slate-500">
        <span>{label}</span>
        {icon}
      </div>
      <p className="text-3xl font-semibold text-slate-900 dark:text-white">{value}</p>
      {helper && <p className="text-sm text-slate-500 dark:text-slate-400">{helper}</p>}
      {tone !== 'default' && <div className={`rounded-2xl px-4 py-2 text-xs font-semibold ${toneClasses[tone]}`}>{tone === 'warning' ? 'Action recommended' : 'Limit reached'}</div>}
    </Card>
  );
}
