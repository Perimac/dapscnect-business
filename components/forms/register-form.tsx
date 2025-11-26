'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { apiClient } from '@/lib/api-client';

const schema = z.object({
  institutionName: z.string().min(2),
  registrationNumber: z.string().min(3),
  institutionType: z.string().min(2),
  country: z.string().min(2),
  contactName: z.string().min(2),
  contactEmail: z.string().email(),
  contactPhone: z.string().min(5),
  billingEmail: z.string().email(),
  billingAddress: z.string().min(5),
  complianceNotes: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

const steps = ['Institution', 'Contact', 'Billing', 'Compliance'];

export function RegisterForm() {
  const [step, setStep] = useState(0);
  const router = useRouter();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      institutionName: '',
      registrationNumber: '',
      institutionType: '',
      country: '',
      contactName: '',
      contactEmail: '',
      contactPhone: '',
      billingEmail: '',
      billingAddress: '',
      complianceNotes: ''
    }
  });

  const nextStep = () => setStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));

  const onSubmit = async (values: FormValues) => {
    if (step < steps.length - 1) {
      nextStep();
      return;
    }

    try {
      await apiClient.post('/institutions/register', values);
      router.push('/pending');
    } catch (error) {
      console.error(error);
      form.setError('institutionName', { message: 'Unable to submit registration right now.' });
    }
  };

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-widest text-slate-500">Step {step + 1}</p>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{steps[step]}</h3>
          <span className="text-sm text-slate-500">{Math.round(progress)}% completed</span>
        </div>
        <Progress value={progress} className="mt-3" />
      </div>

      {step === 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Institution name" error={form.formState.errors.institutionName?.message}>
            <Input {...form.register('institutionName')} placeholder="Acme Bank" />
          </FormField>
          <FormField label="Registration number" error={form.formState.errors.registrationNumber?.message}>
            <Input {...form.register('registrationNumber')} placeholder="BR-2024" />
          </FormField>
          <FormField label="Institution type" error={form.formState.errors.institutionType?.message}>
            <Input {...form.register('institutionType')} placeholder="Bank" />
          </FormField>
          <FormField label="Country" error={form.formState.errors.country?.message}>
            <Input {...form.register('country')} placeholder="Ghana" />
          </FormField>
        </div>
      )}

      {step === 1 && (
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Primary contact name" error={form.formState.errors.contactName?.message}>
            <Input {...form.register('contactName')} />
          </FormField>
          <FormField label="Primary contact email" error={form.formState.errors.contactEmail?.message}>
            <Input type="email" {...form.register('contactEmail')} />
          </FormField>
          <FormField label="Contact phone" error={form.formState.errors.contactPhone?.message}>
            <Input {...form.register('contactPhone')} />
          </FormField>
          <FormField label="Billing email" error={form.formState.errors.billingEmail?.message}>
            <Input type="email" {...form.register('billingEmail')} />
          </FormField>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <FormField label="Billing address" error={form.formState.errors.billingAddress?.message}>
            <Textarea rows={4} {...form.register('billingAddress')} />
          </FormField>
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900/30 dark:text-slate-300">
            Billing is powered by Stripe subscriptions. Add payment methods inside the secure billing portal after approval.
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <FormField label="Compliance notes" error={form.formState.errors.complianceNotes?.message}>
            <Textarea rows={5} placeholder="Share regulator requirements or documents" {...form.register('complianceNotes')} />
          </FormField>
          <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500 dark:border-slate-800">
            Drag & drop your compliance documents in the final onboarding call. (File upload handled via backend signed URLs.)
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <Button type="button" variant="ghost" onClick={prevStep} disabled={step === 0}>
          Back
        </Button>
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {step === steps.length - 1 ? 'Submit for review' : 'Continue'}
        </Button>
      </div>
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
