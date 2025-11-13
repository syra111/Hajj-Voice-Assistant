import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  isPaid: boolean;

  
  plan: "free" | "basic" | "premium" | "hajj";
  subscribed: boolean;
  minutesAllowed: number;
  minutesUsed: number;
  unlimitedMinutes: boolean;
  remainingMinutes: number | string; 
  expiresAt?: string; 
  billingAddress?: string;
  paymentMethod?: string; 
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (userData: User) => void;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  setSubscription: (subData: Partial<User>) => void;
  incrementMinutesUsed: (minutes: number) => void;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (userData) => set({ user: userData, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),

      setSubscription: (subData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...subData } : null,
        })),

      incrementMinutesUsed: (minutes) =>
        set((state) => {
          if (!state.user) return {};
          const newMinutesUsed = state.user.minutesUsed + minutes;
          const remaining = state.user.unlimitedMinutes
            ? "Unlimited"
            : Math.max(state.user.minutesAllowed - newMinutesUsed, 0);
          return {
            user: {
              ...state.user,
              minutesUsed: newMinutesUsed,
              remainingMinutes: remaining,
            },
          };
        }),
    }),
    { name: "hajj-auth-storage" }
  )
);

export default useAuthStore;
