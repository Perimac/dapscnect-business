'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface QuotaState {
  used: number;
  increment: (limit?: number) => void;
  reset: () => void;
  setUsed: (value: number) => void;
}

export const useQuotaStore = create<QuotaState>()(
  persist(
    (set) => ({
      used: 0,
      increment: (limit) =>
        set((state) => {
          const targetLimit = typeof limit === 'number' ? limit : Infinity;
          const nextUsed = Math.min(state.used + 1, targetLimit);
          return { used: nextUsed };
        }),
      reset: () => set({ used: 0 }),
      setUsed: (value) => set({ used: Math.max(0, value) })
    }),
    {
      name: 'dapscnect-quota'
    }
  )
);
