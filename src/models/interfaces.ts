export interface ProfileUser {
    id?: string;
    first_name: string;
    last_name: string;
    avatar_url: string;
    user_id: string;
    bio: string;
    created_at: string;
    updated_at: string;
}

export interface User {
    id: string;
    email: string;
    profile: ProfileUser;
    access_token: string;
    refresh_token: string;
    log: string;
}