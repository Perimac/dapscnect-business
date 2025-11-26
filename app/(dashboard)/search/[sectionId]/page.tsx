'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useSearchStore } from '@/store/search-store';

interface Props {
  params: { sectionId: string };
}

export default function SearchSectionDetailPage({ params }: Props) {
  const sectionId = Number(params.sectionId);
  const section = useSearchStore((state) => state.sections.find((item) => item.id === sectionId));
  const hydrated = useSearchStore((state) => state.hydrated);

  if (!hydrated) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Loading saved answers…</CardTitle>
            <CardDescription>Restoring your latest search data.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (!section) {
    return (
      <div className="space-y-6">
        <Link href="/search" className="inline-flex items-center gap-2 text-sm font-medium text-brand">
          <ArrowLeft className="h-4 w-4" /> Back to search
        </Link>
        <Card>
          <CardHeader>
            <CardTitle>Questionnaire not available</CardTitle>
            <CardDescription>Run a new search to load the latest questionnaire answers.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const handleExport = (format: 'excel' | 'pdf' | 'word') => {
    const fileConfig = {
      excel: { ext: 'xlsx', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
      pdf: { ext: 'pdf', mime: 'application/pdf' },
      word: { ext: 'docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }
    } as const;
    const config = fileConfig[format];
    const header = `Section: ${section.title}\nStatus: ${section.status}\nAnswers: ${section.answers.length}\n`;
    const rows = section.answers.map((answer) => `${answer.question}\t${answer.answer}`).join('\n');
    const content = `${header}\nQuestion\tAnswer\n${rows}`;
    const blob = new Blob([content], { type: config.mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    link.href = url;
    link.download = `${slug || 'search-result'}.${config.ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <Link href="/search" className="inline-flex items-center gap-2 text-sm font-medium text-brand">
        <ArrowLeft className="h-4 w-4" /> Back to search
      </Link>
      <Card>
        <CardHeader className="space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <CardTitle>{section.title}</CardTitle>
              <CardDescription>{section.answers.length} captured answer{section.answers.length === 1 ? '' : 's'}.</CardDescription>
            </div>
            <Badge variant="outline" className="capitalize">
              {section.status.replace(/_/g, ' ')}
            </Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => handleExport('excel')}>
              Export Excel
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport('pdf')}>
              Export PDF
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport('word')}>
              Export Word
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {section.answers.map((answer) => (
            <div key={answer.id} className="rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
              <p className="text-xs uppercase tracking-wide text-slate-400">{answer.question}</p>
              <p className="mt-2 text-base font-medium text-slate-900 dark:text-white">{answer.answer}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
