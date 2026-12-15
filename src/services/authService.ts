import type { LoginCredentials, LoginResponse, Role, TokenPayload } from '../types/auth';

interface DemoUser {
  username: string;
  password: string;
  role: Role;
}

const DEMO_USERS: DemoUser[] = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'student', password: 'student123', role: 'user' },
];

const TOKEN_LIFETIME_SECONDS = 30 * 60;

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const encodePart = (value: object): string => btoa(JSON.stringify(value));

export async function login({ username, password }: LoginCredentials): Promise<LoginResponse> {
  await delay(600);
  const match = DEMO_USERS.find((u) => u.username === username && u.password === password);
  if (!match) {
    throw new Error('Invalid username or password');
  }
  const payload: TokenPayload = {
    sub: match.username,
    role: match.role,
    exp: Math.floor(Date.now() / 1000) + TOKEN_LIFETIME_SECONDS,
  };
  const token = `${encodePart({ alg: 'none', typ: 'JWT' })}.${encodePart(payload)}.simulated-signature`;
  return { token, user: { username: match.username, role: match.role } };
}

export function decodeToken(token: string): TokenPayload | null {
  try {
    return JSON.parse(atob(token.split('.')[1])) as TokenPayload;
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = decodeToken(token);
  return payload === null || payload.exp * 1000 <= Date.now();
}