import Link from 'next/link';
import { Shield } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LoginForm } from '@/components/forms/login-form';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-brand/10 px-6 py-12 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
      <Card className="w-full max-w-lg">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
            <Shield className="h-6 w-6" />
          </div>
          <CardTitle>Institution Login</CardTitle>
          <CardDescription>Enter your credentials to access the DapsCnect institutional portal.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <LoginForm />
          <p className="text-center text-sm text-slate-500 dark:text-slate-200">
            Need access? <Link href="/register" className="text-brand dark:text-white">Start registration</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
