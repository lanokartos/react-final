import { create } from 'zustand';
import type { AuthUser } from '../types/shop';
import { USERS } from '../data/users';
import { persist } from 'zustand/middleware';

interface AuthStore {
  user: AuthUser | null;
  error: string | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      error: null,
      login: (email, password) => {
        const foundUser = USERS.find(
          (u) =>
            u.email.toLowerCase() === email.trim().toLowerCase() &&
            u.password === password,
        );
        if (!foundUser) {
          set({ user: null, error: 'Invalid email or password' });
          return false;
        } else {
          const safeUser: AuthUser = {
            id: foundUser.id,
            name: foundUser.name,
            email: foundUser.email,
          };
          set({ user: safeUser, error: null });
          return true;
        }
      },
      logout: () => set({ user: null, error: null }),
    }),
    {
      name: 'shop-auth-storage',
      partialize: (state) => ({ user: state.user }),
    },
  ),
);
