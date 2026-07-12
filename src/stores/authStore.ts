import { create } from "zustand";

type AuthState = {
  userId: string | null;
  isAnonymous: boolean;
  setUser: (userId: string | null, isAnonymous?: boolean) => void;
  clearUser: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  userId: null,
  isAnonymous: true,
  setUser: (userId, isAnonymous = false) => set({ userId, isAnonymous }),
  clearUser: () => set({ userId: null, isAnonymous: true }),
}));
