import { AlertTriangle, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AlertBannerProps {
  tone: 'warning' | 'danger';
  message: string;
  action?: React.ReactNode;
}

export function AlertBanner({ tone, message, action }: AlertBannerProps) {
  return (
    <div className={cn('flex items-center justify-between gap-4 rounded-3xl border px-5 py-4 text-sm', tone === 'warning' ? 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100' : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100')}>
      <div className="flex items-center gap-3">
        {tone === 'warning' ? <AlertTriangle className="h-5 w-5" /> : <ShieldAlert className="h-5 w-5" />}
        <p>{message}</p>
      </div>
      {action}
    </div>
  );
}
