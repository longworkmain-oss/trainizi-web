# trainizi-web

A full-stack learning project that mirrors the Trainizi/YMH platform as a web app.

Built for progressively learning backend architecture and frontend integration through reading, tracing, and extending real code.

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + TypeScript + Vite + React Router v6 |
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL 15 (via Docker) |
| Auth | JWT (jsonwebtoken) + bcryptjs |

## Project structure

```
trainizi-web/
├── backend/
│   ├── src/
│   │   ├── config/database.ts       ← pg connection pool
│   │   ├── middleware/
│   │   │   ├── auth.ts              ← STUB: requireAuth (TRZ-13)
│   │   │   └── errorHandler.ts      ← AppError + Express error handler
│   │   ├── modules/
│   │   │   ├── auth/                ← STUB: register, login (TRZ-11, TRZ-12)
│   │   │   ├── courses/             ← DONE: listCourses, getCourse
│   │   │   ├── enrollments/         ← STUB: CRUD endpoints (TRZ-21)
│   │   │   └── progress/            ← STUB: lesson completion (TRZ-31)
│   │   └── index.ts                 ← Express app
│   └── db/
│       ├── schema.sql               ← users, courses, lessons, enrollments, lesson_progress
│       └── seed.sql                 ← 6 courses with 3–5 lessons each
├── frontend/
│   ├── src/
│   │   ├── api/                     ← fetch wrappers (auth, courses, enrollments)
│   │   ├── components/              ← Navbar, CourseCard
│   │   ├── context/AuthContext.tsx  ← STUB: login/logout/register (TRZ-22)
│   │   ├── pages/
│   │   │   ├── CoursesPage.tsx      ← DONE: course grid
│   │   │   ├── CourseDetailPage.tsx ← DONE (enroll button is a stub — TRZ-23)
│   │   │   ├── LoginPage.tsx        ← STUB (TRZ-22)
│   │   │   └── RegisterPage.tsx     ← STUB (TRZ-22)
│   │   └── App.tsx                  ← BrowserRouter + all routes
│   └── vite.config.ts               ← proxy /api → localhost:3001
└── docker-compose.yml               ← PostgreSQL only
```

## Setup

### 1. Start the database

```bash
docker compose up -d
```

This starts PostgreSQL on port 5432 and auto-runs `schema.sql` + `seed.sql`.

### 2. Start the backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend runs on `http://localhost:3001`.

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`. All `/api/*` requests proxy to the backend automatically.

## What works out of the box

- `GET /api/courses` — lists all 6 courses
- `GET /api/courses/:id` — course detail with lessons
- Course grid and detail pages in the browser

## What's left for you to build (tickets in GitHub Issues)

| Epic | Tickets |
|---|---|
| Auth backend | TRZ-11 (register), TRZ-12 (login + JWT), TRZ-13 (requireAuth middleware) |
| Auth frontend | TRZ-22 (AuthContext + LoginPage + RegisterPage) |
| Enrollment | TRZ-21 (backend), TRZ-23 (frontend Enroll button) |
| Progress | TRZ-31 (backend), TRZ-32 (frontend checkboxes) |

Start with TRZ-01 (architecture trace) before writing any code.
