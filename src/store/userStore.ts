import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile } from '../data/types';
import { userProfile as initialProfile } from '../data/mockData';

interface UserState {
  profile: UserProfile;
  isAuthenticated: boolean;
  updateProfile: (updates: Partial<UserProfile>) => void;
  login: (email: string, username?: string) => void;
  signup: (username: string, email: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: initialProfile,
      isAuthenticated: true,
      updateProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),
      login: (email, username) =>
        set((state) => ({
          isAuthenticated: true,
          profile: {
            ...state.profile,
            email,
            ...(username ? { username } : {}),
          },
        })),
      signup: (username, email) =>
        set((state) => ({
          isAuthenticated: true,
          profile: {
            ...state.profile,
            username,
            email,
          },
        })),
      logout: () =>
        set(() => ({
          isAuthenticated: false,
        })),
    }),
    {
      name: '@komik_user_store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
