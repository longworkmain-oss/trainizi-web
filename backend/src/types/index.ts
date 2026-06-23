// ─── Database row shapes (what PostgreSQL returns) ────────────────────────────

export interface UserRow {
  id: string
  email: string
  password_hash: string
  full_name: string
  created_at: string
}

export interface CourseRow {
  id: string
  title: string
  description: string
  duration: string
  level: 'beginner' | 'intermediate' | 'advanced'
  category: string
  created_at: string
}

export interface LessonRow {
  id: string
  course_id: string
  title: string
  order_index: number
  duration: string
}

export interface EnrollmentRow {
  id: string
  user_id: string
  course_id: string
  enrolled_at: string
}

export interface LessonProgressRow {
  id: string
  user_id: string
  lesson_id: string
  completed_at: string
}

// ─── API response shapes (camelCase, what the frontend receives) ───────────────

export interface CourseResponse {
  id: string
  title: string
  description: string
  duration: string
  level: 'beginner' | 'intermediate' | 'advanced'
  category: string
}

export interface LessonResponse {
  id: string
  courseId: string
  title: string
  orderIndex: number
  duration: string
}

export interface CourseDetailResponse extends CourseResponse {
  lessons: LessonResponse[]
}

export interface EnrollmentResponse {
  id: string
  userId: string
  courseId: string
  enrolledAt: string
}

export interface ProgressResponse {
  lessonId: string
  completedAt: string
}

// ─── JWT payload ──────────────────────────────────────────────────────────────
// This is the data encoded inside the token. Keep it small.
export interface JwtPayload {
  userId: string
  email: string
}

// ─── Express Request extension ────────────────────────────────────────────────
// After auth middleware runs, req.user is available on protected routes.
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload
    }
  }
}
