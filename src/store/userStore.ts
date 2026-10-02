import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, ProfileUser } from '../models/interfaces';
import { UserProfile } from '../data/types';
import {
  signupUser,
  signinUser,
  updateUserProfile,
  refreshAuthToken,
  SignupPayload,
  SigninPayload,
  UpdateProfilePayload,
} from '../services/authApi';

interface UserState {
  user: User | null;
  profile: UserProfile | null;
  isAuthenticated: boolean;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updateProfileBackend: (payload: UpdateProfilePayload) => Promise<ProfileUser>;
  login: (payload: SigninPayload) => Promise<User>;
  signup: (payload: SignupPayload) => Promise<User>;
  refreshSession: () => Promise<User | null>;
  logout: () => void;
}

function createUserProfile(user: User): UserProfile {
  const fullName = `${user.profile.first_name} ${user.profile.last_name}`.trim();
  return {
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
}

let refreshInFlight: Promise<User | null> | null = null;

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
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
      updateProfileBackend: async (payload: UpdateProfilePayload): Promise<ProfileUser> => {
        const state = get();
        if (!state.user || !state.user.access_token) {
          throw new Error('You must be signed in to edit your profile.');
        }

        const profileId = state.user.profile?.id || state.user.profile?.user_id || state.user.id;
        const updatedProfileUser = await updateUserProfile(
          profileId,
          state.user.access_token,
          payload
        );

        const fullName = `${updatedProfileUser.first_name} ${updatedProfileUser.last_name}`.trim();
        const updatedUserProfile: UserProfile = {
          id: state.user.id,
          username: fullName || state.user.email.split('@')[0],
          email: state.user.email,
          bio: updatedProfileUser.bio,
          avatarUrl:
            updatedProfileUser.avatar_url ||
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
          tier: state.profile?.tier || 'FREE TIER',
          memberSince: state.profile?.memberSince || new Date().getFullYear().toString(),
          isPremium: state.profile?.isPremium || false,
          stats: state.profile?.stats || {
            comicsRead: 0,
            readingTimeHours: 0,
            streakDays: 0,
          },
        };

        set({
          user: {
            ...state.user,
            profile: updatedProfileUser,
          },
          profile: updatedUserProfile,
        });

        return updatedProfileUser;
      },
      login: async (payload: SigninPayload): Promise<User> => {
        const user = await signinUser(payload);
        const profile = createUserProfile(user);

        set({
          user,
          profile,
          isAuthenticated: true,
        });

        return user;
      },
      signup: async (payload: SignupPayload): Promise<User> => {
        const user = await signupUser(payload);
        const profile = createUserProfile(user);

        set({
          user,
          profile,
          isAuthenticated: true,
        });

        return user;
      },
      refreshSession: async (): Promise<User | null> => {
        // Prevent concurrent token refresh calls which could consume single-use tokens
        if (refreshInFlight) {
          return refreshInFlight;
        }

        const runRefresh = async (): Promise<User | null> => {
          const state = get();
          const currentRefreshToken = state.user?.refresh_token;

          if (!currentRefreshToken) {
            return null;
          }

          try {
            const updatedUser = await refreshAuthToken(currentRefreshToken);
            const updatedProfile = createUserProfile(updatedUser);

            set({
              user: updatedUser,
              profile: updatedProfile,
              isAuthenticated: true,
            });

            return updatedUser;
          } catch (error: any) {
            console.warn('Failed to refresh session on load:', error);

            // If refresh token is expired or invalid (e.g. 401), clear the invalid session
            const isAuthError =
              error?.message?.includes('401') ||
              error?.message?.toLowerCase().includes('invalid') ||
              error?.message?.toLowerCase().includes('expired');

            if (isAuthError) {
              set({
                user: null,
                profile: null,
                isAuthenticated: false,
              });
            }
            return null;
          } finally {
            refreshInFlight = null;
          }
        };

        refreshInFlight = runRefresh();
        return refreshInFlight;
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
      onRehydrateStorage: () => (state) => {
        // When AsyncStorage rehydration completes on initial load, attempt session refresh
        if (state?.user?.refresh_token) {
          state.refreshSession().catch(() => {});
        }
      },
    }
  )
);

export { signupUser, signinUser, updateUserProfile, refreshAuthToken };
export type { SignupPayload, SigninPayload, UpdateProfilePayload };
