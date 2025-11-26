import { Clock3 } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function PendingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12 dark:bg-slate-950">
      <Card className="w-full max-w-xl text-center">
        <CardHeader className="space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <Clock3 className="h-6 w-6" />
          </div>
          <CardTitle>Application under review</CardTitle>
          <CardDescription>
            Our compliance team is reviewing your submission. We will notify you via email within 1 business day.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-slate-500">
            Keep this page open to auto-refresh your status. We check every 30 seconds so you can jump into the portal as soon as you are cleared.
          </p>
          <Button className="w-full" variant="outline">
            Refresh status
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
