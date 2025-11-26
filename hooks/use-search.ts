'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { useState } from 'react';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email()
});

interface RawQuestion {
  kyc_question_id: number;
  question: string;
  answer?: unknown;
  followup_questions?: RawQuestion[];
  followup_list_answers?: unknown;
}

interface RawQuestionnaireSection {
  id: number;
  questionnaire_id: number;
  status: string;
  section_title?: { title?: string } | null;
  questionnaires?: RawQuestion[];
}

export interface AnswerItem {
  id: number;
  question: string;
  answer: string;
}

export interface QuestionnaireSection {
  id: number;
  questionnaireId: number;
  title: string;
  status: string;
  answers: AnswerItem[];
}

const formatAnswer = (value: unknown) => {
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  return '';
};

const normalizeQuestion = (question: string | undefined) => question?.replace(/\s+/g, ' ').trim() ?? 'Question';

const collectAnswers = (question?: RawQuestion): AnswerItem[] => {
  if (!question) return [];
 
  const answers: AnswerItem[] = [];
  const formattedAnswer = formatAnswer(question.answer);

  if (formattedAnswer) {
    answers.push({
      id: question.kyc_question_id,
      question: normalizeQuestion(question.question),
      answer: formattedAnswer
    });
  }

  (question.followup_questions ?? []).forEach((child) => {
    answers.push(...collectAnswers(child));
  });

  const listAnswers = question.followup_list_answers;
  if (Array.isArray(listAnswers)) {
    listAnswers.forEach((group) => {
      if (Array.isArray(group)) {
        group.forEach((item) => answers.push(...collectAnswers(item as RawQuestion)));
      } else {
        answers.push(...collectAnswers(group as RawQuestion));
      }
    });
  }

  return answers;
};

const transformQuestionnaires = (sections: RawQuestionnaireSection[] | undefined): QuestionnaireSection[] => {
  if (!sections) return [];

  return sections
    .map((section) => {
 
      const answers = (section.questionnaires ?? []).flatMap((question) => collectAnswers(question));
      return {
        id: section.id,
        questionnaireId: section.questionnaire_id,
        title: section.section_title?.title ?? 'Untitled questionnaire',
        status: section.status ?? 'unknown',
        answers
      } as QuestionnaireSection;
    })
    .filter((section) => section.answers.length > 0);
};

export function useSearch() {
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const queryClient = useQueryClient();

  const mutation = useMutation<QuestionnaireSection[], Error, { email: string }>({
    mutationFn: async ({ email }) => {
      const payload = schema.parse({ email });
      const response = await apiClient.post('/user/kyc/progress/by-email', payload);
      return transformQuestionnaires(response.data?.questionnaires);
    },
    onSuccess: (_, { email }) => {
      setRecentSearches((prev) => [email, ...prev.filter((entry) => entry !== email)].slice(0, 10));
      queryClient.invalidateQueries({ queryKey: ['search-history'] });
      queryClient.invalidateQueries({ queryKey: ['recent-searches'] });
    }
  });

  return {
    recentSearches,
    ...mutation
  };
}
