export interface Course {
  id: string
  title: string
  description: string
  duration: string
  level: 'beginner' | 'intermediate' | 'advanced'
  category: string
}

export interface Lesson {
  id: string
  courseId: string
  title: string
  orderIndex: number
  duration: string
}

export interface CourseDetail extends Course {
  lessons: Lesson[]
}

export interface Enrollment {
  id: string
  userId: string
  courseId: string
  enrolledAt: string
}

export interface LessonProgress {
  lessonId: string
  completedAt: string
}

export interface User {
  id: string
  email: string
  fullName: string
}

// The shape of what the backend returns after login/register
export interface AuthResponse {
  token: string
  user: User
}
