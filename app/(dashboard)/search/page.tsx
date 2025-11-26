'use client';

import { useEffect, useState } from 'react';

import { SearchForm } from '@/components/search/search-form';
import { SearchResults } from '@/components/search/search-results';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useQuota } from '@/hooks/use-quota';
import type { QuestionnaireSection } from '@/hooks/use-search';
import { useSearchStore } from '@/store/search-store';

export default function SearchPage() {
  const quota = useQuota();
  const sections = useSearchStore((state) => state.sections);
  const query = useSearchStore((state) => state.query);
  const setStoredSections = useSearchStore((state) => state.setSections);
  const clearSections = useSearchStore((state) => state.clear);
  const hydrated = useSearchStore((state) => state.hydrated);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (hydrated) {
      setIsReady(true);
    }
  }, [hydrated]);

  const handleResult = (data: QuestionnaireSection[], email: string) => {
    setStoredSections(data, email);
  };
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Search KYC</h1>
        <p className="text-sm text-slate-500">Enter client email to view dossier. Requests require valid token.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Usage status</CardTitle>
          <CardDescription>Your plan determines which sections you can open.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <Badge variant={quota.isNearLimit ? 'warning' : 'default'}>Quota {quota.used}/{quota.limit}</Badge>
          <Badge variant="outline">Plan {quota.plan}</Badge>
          <Badge variant="outline">Tokens left {quota.remaining}</Badge>
          <Badge variant="outline">Overage GH₵2.50/search</Badge>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <SearchForm onResult={handleResult} />
        {isReady && sections.length > 0 && (
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={clearSections}>
              Clear results
            </Button>
          </div>
        )}
      </div>

      <SearchResults sections={isReady ? sections : []} query={isReady ? query : ''} />
    </div>
  );
}
