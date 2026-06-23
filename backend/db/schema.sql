-- ─── Users ────────────────────────────────────────────────────────────────────
CREATE TABLE users (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  email        TEXT        UNIQUE NOT NULL,
  password_hash TEXT       NOT NULL,
  full_name    TEXT        NOT NULL,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Courses ───────────────────────────────────────────────────────────────────
CREATE TABLE courses (
  id           TEXT        PRIMARY KEY,
  title        TEXT        NOT NULL,
  description  TEXT        NOT NULL,
  duration     TEXT        NOT NULL,
  level        TEXT        NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  category     TEXT        NOT NULL,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── Lessons (each course has ordered lessons) ────────────────────────────────
CREATE TABLE lessons (
  id           TEXT        PRIMARY KEY,
  course_id    TEXT        NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title        TEXT        NOT NULL,
  order_index  INTEGER     NOT NULL,
  duration     TEXT        NOT NULL
);

-- ─── Enrollments (one row per user per course they enrolled in) ───────────────
CREATE TABLE enrollments (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id    TEXT        NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  enrolled_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, course_id)
);

-- ─── Lesson Progress (one row per lesson the user completed) ──────────────────
CREATE TABLE lesson_progress (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id    TEXT        NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, lesson_id)
);
