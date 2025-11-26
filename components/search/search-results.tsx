import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { QuestionnaireSection } from '@/hooks/use-search';

interface Props {
  sections: QuestionnaireSection[];
  query?: string;
}

export function SearchResults({ sections, query }: Props) {
  const [searchValue, setSearchValue] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    setSearchValue('');
    setStatusFilter('all');
  }, [query]);

  const normalizedSections = useMemo(() => sections ?? [], [sections]);
  const statusOptions = useMemo(() => {
    const allStatuses = normalizedSections.map((section) => (section.status ?? 'unknown').toLowerCase());
    return Array.from(new Set(allStatuses));
  }, [normalizedSections]);

  const filteredSections = useMemo(() => {
    return normalizedSections.filter((section) => {
      const normalizedStatus = (section.status ?? 'unknown').toLowerCase();
      const matchesStatus = statusFilter === 'all' || normalizedStatus === statusFilter;
      if (!matchesStatus) return false;
      if (!searchValue) return true;
      return section.title.toLowerCase().includes(searchValue.toLowerCase());
    });
  }, [normalizedSections, searchValue, statusFilter]);

  if (!query) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No search yet</CardTitle>
          <CardDescription>Run a query to see questionnaire responses.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (query && normalizedSections.length === 0) {
    return (
      <Card className="border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-50">
        <CardHeader>
          <CardTitle>No Data Found</CardTitle>
          <CardDescription>No data were found for “{query}”. Check the email and try again.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center md:justify-between">
        <Input
          placeholder="Search within these results"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          className="border-slate-200 bg-slate-50 text-sm dark:border-slate-800 dark:bg-slate-900"
        />
        <div className="flex items-center gap-2">
          <label className="text-xs font-medium uppercase tracking-wide text-slate-400">Status</label>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">All</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status.replace(/_/g, ' ')}
              </option>
            ))}
            {!statusOptions.includes('completed') && <option value="completed">Completed</option>}
          </select>
        </div>
      </div>

      {filteredSections.length === 0 ? (
        <Card className="border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
          <CardHeader>
            <CardTitle>No matches</CardTitle>
            <CardDescription>No data matched your search/filter. Adjust the filters to see results.</CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredSections.map((section) => (
            <Link
              key={section.id}
              href={`/search/${section.id}`}
              className="block rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">{section.title}</p>
                <p className="text-sm text-slate-500">{section.answers.length} answer{section.answers.length === 1 ? '' : 's'} captured</p>
              </div>
              <div className="mt-4 space-y-3">
                {section.answers.slice(0, 3).map((answer) => (
                  <div key={answer.id} className="rounded-2xl bg-slate-50 p-3 text-sm dark:bg-slate-800/50">
                    <p className="text-xs uppercase tracking-wide text-slate-400">{answer.question}</p>
                    <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">{answer.answer}</p>
                  </div>
                ))}
                {section.answers.length > 3 && (
                  <p className="text-xs text-slate-500">+{section.answers.length - 3} data available • Click to view details</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
