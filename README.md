# GJUForStudents

Production-oriented Next.js + PostgreSQL platform for students to track grades, calculate GPA, manage courses/semesters, and use a per-course AI assistant based only on their uploaded/owned course context.

## Stack
- Next.js 14 (App Router)
- Prisma + PostgreSQL
- JWT-based secure auth
- Course-scoped RAG assistant

## Quick start
1. `cp .env.example .env`
2. `docker compose up -d`
3. `npm install`
4. `npm run db:migrate`
5. `npm run db:seed`
6. `npm run dev`

## Demo users
- Student: `student@gju.edu` / `Password123!`
- Admin: `admin@gju.edu` / `Password123!`

## Architecture highlights
- Strict ownership isolation via userId-based filters for all student data.
- Relational schema supporting Users, Semesters, Courses, Enrollments, Grades, Assignments, Files, and Chat sessions/messages.
- GPA engine supports weighted credits and customizable scales (`lib/gpa.ts`).
- AI responses are grounded only in uploaded files and notes from that student/course (`lib/rag.ts`).
- Mobile-first UI with dashboard cards, progress bars, and course workspace.
