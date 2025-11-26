'use client';

import { Menu, Bell, SunMedium, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useState } from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { useQuota } from '@/hooks/use-quota';
import { cn } from '@/lib/utils';

export function Topbar() {
  const { theme, setTheme } = useTheme();
  const quota = useQuota();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-100 bg-white/90 px-4 backdrop-blur dark:border-slate-900 dark:bg-slate-950/80">
      <button className="lg:hidden" onClick={() => setOpen((prev) => !prev)}>
        <Menu className="h-6 w-6" />
      </button>
      <div className="flex flex-1 items-center gap-2 text-sm text-slate-500">
        <span>Quota</span>
        <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', quota.isOverLimit ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700')}>
          {quota.used}/{quota.limit}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
        <Link href="/notifications" className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] text-white">3</span>
        </Link>
      </div>
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </header>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-20 bg-slate-900/60 p-4 lg:hidden" onClick={onClose}>
      <nav className="space-y-4 rounded-3xl bg-white p-6 text-lg font-semibold text-slate-700" onClick={(e) => e.stopPropagation()}>
        {[
          ['Dashboard', '/dashboard'],
          ['Search', '/search'],
          ['Billing', '/billing'],
          ['Usage', '/usage'],
          ['Notifications', '/notifications'],
          ['Settings', '/settings']
        ].map(([label, href]) => (
          <Link key={href} href={href} className="block" onClick={onClose}>
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
