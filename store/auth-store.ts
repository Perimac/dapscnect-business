import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SubscriptionPackage {
  id: number;
  subcription_name: string;
  description: string;
  price: number;
  benefits: string[];
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: number;
  fullname: string;
  email_address: string;
  email_verified: boolean;
  phone_number: string | null;
  subscription_package_id: number;
  job_interests: string[];
  is_active: boolean;
  subscription?: SubscriptionPackage;
}

export interface AuthState {
  token: string | null;
  user: UserProfile | null;
  setSession: (payload: { token: string; user: UserProfile }) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setSession: ({ token, user }) => set({ token, user }),
      clearSession: () => set({ token: null, user: null })
    }),
    {
      name: 'dapscnect-auth'
    }
  )
);
