'use client';

import { useState } from 'react';

export function NotificationPreferences() {
  const [email, setEmail] = useState(true);
  const [inApp, setInApp] = useState(true);
  const [threshold, setThreshold] = useState(80);
  return (
    <div className="space-y-4 rounded-2xl border border-slate-100 p-5 text-sm dark:border-slate-800">
      <label className="flex items-center justify-between">
        <div>
          <p className="font-medium text-slate-900 dark:text-white">Email notifications</p>
          <p className="text-xs text-slate-500">Weekly usage summaries and compliance alerts.</p>
        </div>
        <input type="checkbox" className="h-5 w-10 rounded-full bg-slate-200" checked={email} onChange={(e) => setEmail(e.target.checked)} />
      </label>
      <label className="flex items-center justify-between">
        <div>
          <p className="font-medium text-slate-900 dark:text-white">In-app notifications</p>
          <p className="text-xs text-slate-500">Bell icon & push banners for critical events.</p>
        </div>
        <input type="checkbox" className="h-5 w-10 rounded-full bg-slate-200" checked={inApp} onChange={(e) => setInApp(e.target.checked)} />
      </label>
      <div>
        <p className="font-medium text-slate-900 dark:text-white">Usage alert threshold</p>
        <input type="range" min={50} max={100} step={5} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="w-full" />
        <p className="text-xs text-slate-500">Trigger alert at {threshold}% of quota.</p>
      </div>
    </div>
  );
}
