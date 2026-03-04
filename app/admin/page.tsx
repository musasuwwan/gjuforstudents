import { requireSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function AdminPage() {
  const session = requireSession();
  if (session.role !== 'ADMIN') {
    return <main className="container"><p>Admin access only.</p></main>;
  }

  const [departments, courses] = await Promise.all([
    prisma.department.findMany({ orderBy: { name: 'asc' } }),
    prisma.course.findMany({ include: { department: true }, orderBy: { code: 'asc' } })
  ]);

  return (
    <main className="container grid" style={{ paddingTop: '1.5rem' }}>
      <h1>Admin Management</h1>
      <section className="grid cards">
        <article className="card"><h3>Departments</h3>{departments.map((d) => <p key={d.id}>{d.name}</p>)}</article>
        <article className="card"><h3>Courses</h3>{courses.map((c) => <p key={c.id}>{c.code} - {c.title} ({c.department.name})</p>)}</article>
      </section>
    </main>
  );
}
