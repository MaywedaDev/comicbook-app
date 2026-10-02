import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../models/interfaces';
import { UserProfile } from '../data/types';
import { signupUser, SignupPayload } from '../services/authApi';

interface UserState {
  user: User | null;
  profile: UserProfile | null;
  isAuthenticated: boolean;
  updateProfile: (updates: Partial<UserProfile>) => void;
  login: (email: string, username?: string) => void;
  signup: (payload: SignupPayload) => Promise<User>;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      profile: null,
      isAuthenticated: false,
      updateProfile: (updates) =>
        set((state) => ({
          profile: state.profile ? { ...state.profile, ...updates } : null,
          user: state.user
            ? {
                ...state.user,
                profile: {
                  ...state.user.profile,
                  bio: updates.bio ?? state.user.profile.bio,
                  avatar_url: updates.avatarUrl ?? state.user.profile.avatar_url,
                  updated_at: new Date().toISOString(),
                },
              }
            : null,
        })),
      login: (email, username) =>
        set((state) => ({
          isAuthenticated: true,
          profile: state.profile
            ? {
                ...state.profile,
                email,
                ...(username ? { username } : {}),
              }
            : {
                id: `user-${Date.now()}`,
                username: username || email.split('@')[0],
                email,
                bio: '',
                avatarUrl:
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
                tier: 'FREE TIER',
                memberSince: new Date().getFullYear().toString(),
                isPremium: false,
                stats: {
                  comicsRead: 0,
                  readingTimeHours: 0,
                  streakDays: 0,
                },
              },
        })),
      signup: async (payload: SignupPayload): Promise<User> => {
        const user = await signupUser(payload);
        const fullName = `${user.profile.first_name} ${user.profile.last_name}`.trim();
        const profile: UserProfile = {
          id: user.id,
          username: fullName || user.email.split('@')[0],
          email: user.email,
          bio: user.profile.bio,
          avatarUrl:
            user.profile.avatar_url ||
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
          tier: 'FREE TIER',
          memberSince: new Date(user.profile.created_at || Date.now()).getFullYear().toString(),
          isPremium: false,
          stats: {
            comicsRead: 0,
            readingTimeHours: 0,
            streakDays: 0,
          },
        };

        set({
          user,
          profile,
          isAuthenticated: true,
        });

        return user;
      },
      logout: () =>
        set(() => ({
          user: null,
          profile: null,
          isAuthenticated: false,
        })),
    }),
    {
      name: '@komik_user_store_v2',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
export { signupUser };
export type { SignupPayload };
