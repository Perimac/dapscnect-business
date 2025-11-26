'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useQuota } from '@/hooks/use-quota';
import { useSearch, type QuestionnaireSection } from '@/hooks/use-search';
import { useQuotaStore } from '@/store/quota-store';

interface Props {
  onResult: (sections: QuestionnaireSection[], email: string) => void;
}

export function SearchForm({ onResult }: Props) {
  const [email, setEmail] = useState('');
  const { mutateAsync, isPending, recentSearches } = useSearch();
  const [error, setError] = useState<string | null>(null);
  const quota = useQuota();
  const incrementQuota = useQuotaStore((state) => state.increment);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      setError(null);
      const result = await mutateAsync({ email });
      incrementQuota(quota.limit);
      onResult(result, email);
    } catch {
      setError('Unable to fetch KYC data right now.');
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:flex-row">
        <div className="flex flex-1 items-center gap-3">
          <Search className="hidden h-5 w-5 text-slate-400 md:block" />
          <Input
            type="email"
            required
            placeholder="Enter client email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-none bg-transparent text-base"
          />
        </div>
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? 'Searching…' : 'Search KYC'}
        </Button>
      </form>
      {error && <p className="text-sm text-rose-500">{error}</p>}
      {recentSearches.length > 0 && (
        <div className="space-y-2 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900/50 dark:text-slate-300">
          <p className="text-xs uppercase tracking-wide">Recent searches</p>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((item) => (
              <button key={item} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200" onClick={() => setEmail(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
