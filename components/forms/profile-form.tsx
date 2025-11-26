'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  timezone: z.string().min(2)
});

type FormValues = z.infer<typeof schema>;

export function ProfileForm() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: 'Institution User', email: 'user@example.com', timezone: 'GMT' }
  });

  return (
    <form className="space-y-4">
      <FormField label="Full name" error={form.formState.errors.name?.message}>
        <Input {...form.register('name')} />
      </FormField>
      <FormField label="Email" error={form.formState.errors.email?.message}>
        <Input type="email" {...form.register('email')} />
      </FormField>
      <FormField label="Timezone" error={form.formState.errors.timezone?.message}>
        <Input {...form.register('timezone')} />
      </FormField>
      <Button type="button" onClick={() => form.handleSubmit(() => Promise.resolve())()}>
        Save profile
      </Button>
    </form>
  );
}

function FormField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
      <span>{label}</span>
      {children}
      {error && <span className="text-xs text-rose-500">{error}</span>}
    </label>
  );
}
