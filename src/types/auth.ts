export type Role = 'admin' | 'user';

export interface AuthUser {
  username: string;
  role: Role;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface TokenPayload {
  sub: string;
  role: Role;
  exp: number;
}