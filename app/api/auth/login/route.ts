import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { sessionCookieName, signSession } from '@/lib/auth';

export async function POST(req: Request) {
  const form = await req.formData();
  const email = String(form.get('email') || '');
  const password = String(form.get('password') || '');

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  const token = signSession({ userId: user.id, email: user.email, role: user.role });
  const res = NextResponse.redirect(new URL('/dashboard', req.url));
  res.cookies.set(sessionCookieName, token, { httpOnly: true, secure: true, sameSite: 'lax', path: '/' });
  return res;
}
