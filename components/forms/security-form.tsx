'use client';

import { Button } from '@/components/ui/button';

export function SecurityForm() {
  return (
    <div className="space-y-4 text-sm text-slate-500">
      <div className="rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
        <p className="font-semibold text-slate-900 dark:text-white">Two-factor authentication</p>
        <p className="text-sm text-slate-500">Protect billing and admin actions with OTP prompts.</p>
        <Button className="mt-3">Enable 2FA</Button>
      </div>
      <div className="rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
        <p className="font-semibold text-slate-900 dark:text-white">Active sessions</p>
        <p className="text-sm text-slate-500">View and revoke sessions across your devices.</p>
        <Button variant="outline" className="mt-3">
          Review sessions
        </Button>
      </div>
    </div>
  );
}
