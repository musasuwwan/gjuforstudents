import { requireSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import ChatBox from '@/components/ChatBox';

export default async function CoursePage({ params }: { params: { id: string } }) {
  const session = requireSession();

  const course = await prisma.course.findFirst({
    where: { id: params.id, enrollments: { some: { userId: session.userId } } },
    include: {
      assignments: true,
      files: { where: { userId: session.userId } },
      notes: { where: { userId: session.userId } },
      todos: { where: { userId: session.userId } }
    }
  });

  if (!course) return <main className="container"><p>Course not found.</p></main>;

  return (
    <main className="container grid" style={{ paddingTop: '1.5rem' }}>
      <h1>{course.code} — {course.title}</h1>
      <section className="grid cards">
        <article className="card">
          <h3>Assignments & Deadlines</h3>
          {course.assignments.map((a) => <p key={a.id}>{a.title} ({a.type}) — {a.weight}%</p>)}
        </article>
        <article className="card">
          <h3>Student Space</h3>
          <form action={`/api/courses/${course.id}/upload`} method="post" className="grid">
            <input name="name" placeholder="Document name" required />
            <textarea name="content" placeholder="Paste extracted content or notes..." required rows={5} />
            <button type="submit">Save material</button>
          </form>
        </article>
      </section>
      <section className="card"><h3>AI Course Assistant</h3><ChatBox courseId={course.id} /></section>
    </main>
  );
}
