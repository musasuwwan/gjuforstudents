import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const COOKIE_NAME = 'gju_session';

export type Session = { userId: string; email: string; role: 'STUDENT' | 'ADMIN' };

export function signSession(payload: Session) {
  return jwt.sign(payload, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' });
}

export function getSession(): Session | null {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'dev-secret') as Session;
  } catch {
    return null;
  }
}

export function requireSession() {
  const session = getSession();
  if (!session) redirect('/login');
  return session;
}

export const sessionCookieName = COOKIE_NAME;
