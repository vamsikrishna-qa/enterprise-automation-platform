/** Domain model for a platform user, shared across UI and API layers. */
export interface User {
  id?: number;
  username: string;
  email: string;
  password: string;
  role?: 'admin' | 'standard' | 'guest';
}

export interface AuthToken {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
}
