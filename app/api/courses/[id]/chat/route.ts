import { NextResponse } from 'next/server';
import { requireSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { answerFromCourseContext } from '@/lib/rag';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const session = requireSession();
  const { question } = await req.json();

  const [notes, files] = await Promise.all([
    prisma.courseNote.findMany({ where: { userId: session.userId, courseId: params.id } }),
    prisma.courseFile.findMany({ where: { userId: session.userId, courseId: params.id } })
  ]);

  const snippets = [
    ...notes.map((n) => ({ source: `note:${n.title}`, text: n.content })),
    ...files.map((f) => ({ source: `file:${f.name}`, text: f.extractedText }))
  ];

  const rag = answerFromCourseContext(question, snippets);

  const chat = await prisma.chatSession.create({
    data: {
      title: question.slice(0, 40),
      userId: session.userId,
      courseId: params.id,
      messages: {
        create: [
          { role: 'user', content: question },
          { role: 'assistant', content: rag.answer, citations: rag.citations.join(', ') }
        ]
      }
    }
  });

  return NextResponse.json({ ...rag, chatId: chat.id });
}
