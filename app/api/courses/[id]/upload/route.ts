import { NextResponse } from 'next/server';
import { requireSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const session = requireSession();
  const form = await req.formData();
  const name = String(form.get('name') || 'untitled.txt');
  const content = String(form.get('content') || '');

  await prisma.courseFile.create({
    data: {
      userId: session.userId,
      courseId: params.id,
      name,
      fileUrl: `/uploads/${name}`,
      mimeType: 'text/plain',
      extractedText: content
    }
  });

  return NextResponse.redirect(new URL(`/courses/${params.id}`, req.url));
}
