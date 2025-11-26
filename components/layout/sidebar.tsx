'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Bell, CreditCard, LayoutDashboard, Search, Settings } from 'lucide-react';

import { cn } from '@/lib/utils';
import { useQuota } from '@/hooks/use-quota';
import { Progress } from '@/components/ui/progress';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/billing', label: 'Billing', icon: CreditCard },
  { href: '/usage', label: 'Usage', icon: BarChart3 },
  { href: '/notifications', label: 'Notifications', icon: Bell },
  { href: '/settings', label: 'Settings', icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();
  const quota = useQuota();
  return (
    <aside className="hidden min-h-screen w-64 flex-col border-r border-slate-100 bg-white px-4 py-8 dark:border-slate-900 dark:bg-slate-950 lg:flex">
      <div className="space-y-8">
        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-white">Dapscnect Portal</p>
          <p className="text-xs text-slate-500">Enterprise KYC</p>
        </div>
        <nav className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} className={cn('flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900/40', active && 'bg-slate-900 text-white shadow-lg dark:bg-white dark:text-slate-900')}>
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto space-y-3 rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Plan: {quota.plan}</span>
          <span>
            {quota.used}/{quota.limit}
          </span>
        </div>
        <Progress value={quota.percent} />
        {quota.isNearLimit && <p className="text-xs text-amber-600">80% threshold reached. Consider upgrading.</p>}
        {quota.isOverLimit && <p className="text-xs text-rose-600">Limit reached. Enable overage or upgrade.</p>}
      </div>
    </aside>
  );
}
