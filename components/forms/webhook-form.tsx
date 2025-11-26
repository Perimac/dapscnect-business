'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function WebhookForm() {
  const [url, setUrl] = useState('https://');
  return (
    <div className="space-y-3 rounded-2xl border border-slate-100 p-5 dark:border-slate-800">
      <p className="text-sm text-slate-500">Configure webhook callbacks (Enterprise).</p>
      <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/webhook" />
      <Button>Save webhook</Button>
    </div>
  );
}
