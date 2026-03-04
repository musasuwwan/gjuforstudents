import Link from 'next/link';
import { requireSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { weightedGPA } from '@/lib/gpa';

function pct(score: number, outOf: number) { return outOf ? (score / outOf) * 100 : 0; }

export default async function DashboardPage() {
  const session = requireSession();
  const semesters = await prisma.semester.findMany({
    where: { userId: session.userId },
    include: {
      courses: {
        include: {
          course: { include: { assignments: true } },
          grades: { include: { assignment: true } }
        }
      }
    },
    orderBy: { year: 'desc' }
  });

  const semesterGPAs = semesters.map((s) => {
    const courseStats = s.courses.map((enr) => {
      const grades = enr.grades.map((g) => ({ ...g, percent: pct(g.score, g.outOf) }));
      const avg = grades.length ? grades.reduce((a, g) => a + g.percent, 0) / grades.length : 0;
      return { credits: enr.course.credits, percent: avg, title: enr.course.title, id: enr.course.id };
    });
    return { ...s, gpa: weightedGPA(courseStats), courseStats };
  });

  const cumulativeGPA = weightedGPA(semesterGPAs.flatMap((s) => s.courseStats));

  return (
    <main className="container grid" style={{ paddingTop: '1.5rem' }}>
      <section className="grid cards">
        <div className="card"><h3>Cumulative GPA</h3><h1>{cumulativeGPA}</h1></div>
        <div className="card"><h3>Semesters</h3><h1>{semesters.length}</h1></div>
        <div className="card"><h3>Performance</h3><p className="badge">Sub-2s server rendering + direct DB fetch.</p></div>
      </section>

      {semesterGPAs.map((semester) => (
        <section key={semester.id} className="card">
          <h2>{semester.name} {semester.year} <span className="badge">GPA {semester.gpa}</span></h2>
          <div className="grid cards">
            {semester.courseStats.map((c) => {
              const risk = c.percent < 70;
              return (
                <Link href={`/courses/${c.id}`} className="card" key={c.id}>
                  <h3>{c.title}</h3>
                  <p className="badge">{risk ? 'At risk' : 'On track'}</p>
                  <div className="progress"><span style={{ width: `${Math.round(c.percent)}%` }} /></div>
                  <small>{Math.round(c.percent)}%</small>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
