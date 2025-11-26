import Link from 'next/link';
import { ClipboardList } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RegisterForm } from '@/components/forms/register-form';

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-brand/10 px-6 py-12 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
      <Card className="w-full max-w-3xl">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
            <ClipboardList className="h-6 w-6" />
          </div>
          <CardTitle>Register your institution</CardTitle>
          <CardDescription>Tell us about your organization to unlock the secure portal.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <RegisterForm />
          <p className="text-center text-sm text-slate-500">
            Already approved? <Link href="/login" className="text-brand">Sign in</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
