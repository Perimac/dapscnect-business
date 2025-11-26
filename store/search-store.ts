'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import type { QuestionnaireSection } from '@/hooks/use-search';

interface SearchState {
  sections: QuestionnaireSection[];
  query: string;
  hydrated: boolean;
  setSections: (sections: QuestionnaireSection[], query: string) => void;
  clear: () => void;
  setHydrated: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      sections: [],
      query: '',
      hydrated: false,
      setSections: (sections, query) => set({ sections, query }),
      clear: () => set({ sections: [], query: '' }),
      setHydrated: () => set({ hydrated: true })
    }),
    {
      name: 'dapscnect-search',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      }
    }
  )
);
