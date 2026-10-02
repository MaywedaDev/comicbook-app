import { Platform } from 'react-native';
import { User } from '../models/interfaces';

export interface SignupPayload {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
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

  const user: User = {
    id: String(data.user?.ID ?? data.user?.id ?? ''),
    email: data.user?.email ?? payload.email,
    profile: {
      first_name: data.user?.profile?.first_name ?? payload.first_name,
      last_name: data.user?.profile?.last_name ?? payload.last_name,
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

  return user;
}
