import { Platform } from 'react-native';
import { User, ProfileUser } from '../models/interfaces';

export interface SignupPayload {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}

export interface SigninPayload {
  email: string;
  password: string;
}

export interface UpdateProfilePayload {
  first_name?: string;
  last_name?: string;
  bio?: string;
  avatar_url?: string;
}

export function getApiBaseUrl(): string {
  let url =
    process.env.EXPO_PUBLIC_API_URL ||
    process.env.API_URL ||
    'localhost:8080';

  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = `http://${url}`;
  }

  // Map localhost to 10.0.2.2 when running on Android emulator
  if (Platform.OS === 'android' && url.includes('localhost')) {
    url = url.replace('localhost', '10.0.2.2');
  }

  return url.replace(/\/+$/, '');
}

export function getApiKey(): string {
  return (
    process.env.EXPO_PUBLIC_API_KEY ||
    process.env.API_KEY ||
    'ZW9VyFQcpuFuxraVQgRWMq7LodUbnAkC'
  );
}

function mapToUser(data: any, fallbackEmail: string, fallbackFirstName = '', fallbackLastName = ''): User {
  return {
    id: String(data.user?.ID ?? data.user?.id ?? ''),
    email: data.user?.email ?? fallbackEmail,
    profile: {
      id: String(data.user?.profile?.ID ?? data.user?.profile?.id ?? data.user?.ID ?? ''),
      first_name: data.user?.profile?.first_name ?? fallbackFirstName,
      last_name: data.user?.profile?.last_name ?? fallbackLastName,
      avatar_url: data.user?.profile?.avatar_url ?? '',
      user_id: String(data.user?.profile?.user_id ?? data.user?.ID ?? ''),
      bio: data.user?.profile?.bio ?? '',
      created_at:
        data.user?.profile?.CreatedAt ??
        data.user?.profile?.created_at ??
        new Date().toISOString(),
      updated_at:
        data.user?.profile?.UpdatedAt ??
        data.user?.profile?.updated_at ??
        new Date().toISOString(),
    },
    access_token: data.token ?? data.access_token ?? '',
    refresh_token: data.refresh_token ?? '',
    log: data.log ?? '',
  };
}

/**
 * Signs up a user via the Komik API using API_URL and API_KEY.
 * Returns the created User model compliant with src/models/interfaces.ts.
 */
export async function signupUser(payload: SignupPayload): Promise<User> {
  const baseUrl = getApiBaseUrl();
  const apiKey = getApiKey();

  const response = await fetch(`${baseUrl}/auth/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': apiKey,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg =
      data.error ||
      data.message ||
      `Signup failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return mapToUser(data, payload.email, payload.first_name, payload.last_name);
}

/**
 * Signs in a user via the Komik API using API_URL and API_KEY.
 * Returns the authenticated User model compliant with src/models/interfaces.ts.
 */
export async function signinUser(payload: SigninPayload): Promise<User> {
  const baseUrl = getApiBaseUrl();
  const apiKey = getApiKey();

  const response = await fetch(`${baseUrl}/auth/signin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': apiKey,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg =
      data.error ||
      data.message ||
      `Login failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return mapToUser(data, payload.email);
}

/**
 * Updates a user's profile via PATCH /profile/{id} (with fallback to /profiles/{id})
 * Requires API key and user's Bearer access token.
 */
export async function updateUserProfile(
  profileId: string | number,
  token: string,
  payload: UpdateProfilePayload
): Promise<ProfileUser> {
  const baseUrl = getApiBaseUrl();
  const apiKey = getApiKey();

  const options = {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': apiKey,
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  };

  // Try PATCH /profile/{id} first as requested; if 404, fallback to /profiles/{id}
  let response = await fetch(`${baseUrl}/profile/${profileId}`, options);
  if (response.status === 404) {
    response = await fetch(`${baseUrl}/profiles/${profileId}`, options);
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg =
      data.error ||
      data.message ||
      `Profile update failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  const p = data.profile || {};
  return {
    id: String(p.ID ?? p.id ?? profileId),
    first_name: p.first_name ?? payload.first_name ?? '',
    last_name: p.last_name ?? payload.last_name ?? '',
    avatar_url: p.avatar_url ?? payload.avatar_url ?? '',
    user_id: String(p.user_id ?? ''),
    bio: p.bio ?? payload.bio ?? '',
    created_at: p.CreatedAt ?? p.created_at ?? new Date().toISOString(),
    updated_at: p.UpdatedAt ?? p.updated_at ?? new Date().toISOString(),
  };
}

/**
 * Refreshes session tokens via POST /auth/refresh using API_URL and API_KEY.
 * Returns the updated User model with fresh access_token, refresh_token, and user/profile data.
 */
export async function refreshAuthToken(refreshToken: string): Promise<User> {
  const baseUrl = getApiBaseUrl();
  const apiKey = getApiKey();

  const response = await fetch(`${baseUrl}/auth/refresh`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': apiKey,
    },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg =
      data.error ||
      data.message ||
      `Token refresh failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return mapToUser(data, data.user?.email || '');
}

