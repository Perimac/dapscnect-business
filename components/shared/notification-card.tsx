import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface NotificationCardProps {
  title: string;
  body: string;
  category: 'system' | 'billing' | 'compliance';
  timestamp: string;
}

const categoryTone: Record<NotificationCardProps['category'], { label: string; variant: 'default' | 'warning' | 'destructive' }> = {
  system: { label: 'System', variant: 'default' },
  billing: { label: 'Billing', variant: 'warning' },
  compliance: { label: 'Compliance', variant: 'destructive' }
};

export function NotificationCard({ title, body, category, timestamp }: NotificationCardProps) {
  const tone = categoryTone[category];
  return (
    <div className="space-y-2 rounded-3xl border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <Badge variant={tone.variant}>{tone.label}</Badge>
        <span className="text-xs text-slate-500">{timestamp}</span>
      </div>
      <div>
        <p className="text-base font-semibold text-slate-900 dark:text-white">{title}</p>
        <p className="text-sm text-slate-500">{body}</p>
      </div>
      <Button variant="ghost" className="text-sm">
        Mark as read
      </Button>
    </div>
  );
}
