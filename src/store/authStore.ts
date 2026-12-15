import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { AuthUser, LoginResponse } from '../types/auth';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  signIn: (response: LoginResponse) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      signIn: ({ token, user }) => set({ token, user }),
      signOut: () => set({ token: null, user: null }),
    }),
    {
      name: 'taskmanager-auth',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);