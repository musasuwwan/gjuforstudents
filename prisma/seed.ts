import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const dept = await prisma.department.upsert({ where: { name: 'Computer Engineering' }, update: {}, create: { name: 'Computer Engineering' } });
  const passwordHash = await bcrypt.hash('Password123!', 10);

  await prisma.user.upsert({
    where: { email: 'admin@gju.edu' },
    update: {},
    create: { email: 'admin@gju.edu', name: 'Admin User', passwordHash, role: 'ADMIN', departmentId: dept.id }
  });

  const student = await prisma.user.upsert({
    where: { email: 'student@gju.edu' },
    update: {},
    create: { email: 'student@gju.edu', name: 'Lina Student', passwordHash, departmentId: dept.id }
  });

  const semester = await prisma.semester.create({
    data: { name: 'Fall', year: 2026, userId: student.id, startDate: new Date('2026-09-01'), endDate: new Date('2026-12-31') }
  });

  const course = await prisma.course.upsert({
    where: { code_title: { code: 'CEN301', title: 'Algorithms' } },
    update: {},
    create: { code: 'CEN301', title: 'Algorithms', credits: 3, departmentId: dept.id }
  });

  const enrollment = await prisma.enrollment.create({ data: { userId: student.id, semesterId: semester.id, courseId: course.id } });
  const assignment = await prisma.assignment.create({
    data: { courseId: course.id, title: 'Midterm', type: 'Exam', weight: 35, dueDate: new Date('2026-10-25') }
  });
  await prisma.grade.create({ data: { enrollmentId: enrollment.id, assignmentId: assignment.id, score: 78, outOf: 100 } });

  await prisma.courseNote.create({
    data: { userId: student.id, courseId: course.id, title: 'Lecture 1', content: 'Big-O notation compares algorithm growth rates.' }
  });

  await prisma.courseFile.create({
    data: {
      userId: student.id,
      courseId: course.id,
      name: 'sorting-notes.pdf',
      fileUrl: '/uploads/sorting-notes.pdf',
      mimeType: 'application/pdf',
      extractedText: 'Merge sort has O(n log n) runtime and is stable.'
    }
  });
}

main().finally(async () => prisma.$disconnect());
