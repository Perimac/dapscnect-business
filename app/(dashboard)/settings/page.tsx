import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProfileForm } from '@/components/forms/profile-form';
import { SecurityForm } from '@/components/forms/security-form';
import { NotificationPreferences } from '@/components/forms/notification-preferences';
import { WebhookForm } from '@/components/forms/webhook-form';
import { TeamTable } from '@/components/settings/team-table';
import { LogoutCard } from '@/components/settings/logout-card';

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-slate-500">Configure account, billing, and platform controls.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Manage your user identity.</CardDescription>
          </CardHeader>
          <CardContent>
            <ProfileForm />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>Protect sensitive actions.</CardDescription>
          </CardHeader>
          <CardContent>
            <SecurityForm />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Notification preferences</CardTitle>
            <CardDescription>Customize alerts.</CardDescription>
          </CardHeader>
          <CardContent>
            <NotificationPreferences />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Webhooks & API</CardTitle>
            <CardDescription>Enterprise automation hooks.</CardDescription>
          </CardHeader>
          <CardContent>
            <WebhookForm />
          </CardContent>
        </Card>
      </div>
      <TeamTable />
      <LogoutCard />
    </div>
  );
}
