import { NotificationCard } from '@/components/shared/notification-card';

const notifications = [
  {
    title: 'Payment failed',
    body: 'April subscription could not be processed. Finance admin must update card.',
    category: 'billing' as const,
    timestamp: '2h ago'
  },
  {
    title: 'Usage alert',
    body: '80% of quota consumed. Upgrade to Professional to unlock more searches.',
    category: 'system' as const,
    timestamp: '4h ago'
  },
  {
    title: 'Compliance action required',
    body: 'Two clients have expiring documents. Request updated proof of address.',
    category: 'compliance' as const,
    timestamp: '1d ago'
  }
];

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Notifications</h1>
        <p className="text-sm text-slate-500">Billing, compliance, and system updates.</p>
      </div>
      <div className="space-y-4">
        {notifications.map((notification) => (
          <NotificationCard key={notification.title} {...notification} />
        ))}
      </div>
    </div>
  );
}
