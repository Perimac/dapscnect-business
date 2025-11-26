'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/store/auth-store';
import { apiClient } from '@/lib/api-client';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  remember: z.boolean().default(false)
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get('callbackUrl') ?? '/dashboard';
  const setSession = useAuthStore((state) => state.setSession);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '', remember: false }
  });

  const onSubmit = async (values: FormValues) => {
    try {
      setError(null);
      const response = await apiClient.post('/user/login', {
        email_address: values.email,
        password: values.password
      });
      if (!response.data?.success) {
        throw new Error(response.data?.message ?? 'Login failed');
      }
      const { token, user } = response.data;
      setSession({ token, user });
      window.localStorage.setItem('dapscnect_token', token);
      if (values.remember) {
        window.localStorage.setItem('dapscnect_user', JSON.stringify(user));
      } else {
        window.localStorage.removeItem('dapscnect_user');
      }
      router.push(callbackUrl);
    } catch (err) {
      console.error(err);
      setError('Unable to authenticate. Check your credentials.');
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="email">
          Email address
        </label>
        <Input id="email" type="email" autoComplete="email" {...form.register('email')} />
        {form.formState.errors.email && <p className="text-sm text-rose-500">{form.formState.errors.email.message}</p>}
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="password">
          Password
        </label>
        <Input id="password" type="password" autoComplete="current-password" {...form.register('password')} />
        {form.formState.errors.password && <p className="text-sm text-rose-500">{form.formState.errors.password.message}</p>}
      </div>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="h-4 w-4 rounded border-slate-300" {...form.register('remember')} />
          Remember me
        </label>
        <button type="button" className="text-brand underline-offset-4 dark:text-white" onClick={() => router.push('/forgot-password')}>
          Forgot password?
        </button>
      </div>
      {error && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}
      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? 'Signing in…' : 'Sign in'}
      </Button>
    </form>
  );
}
