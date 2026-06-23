import { db } from '../../config/database'
import { CourseRow, LessonRow, CourseResponse, CourseDetailResponse, LessonResponse } from '../../types'
import { AppError } from '../../middleware/errorHandler'

// Converts a database row (snake_case) to the API response shape (camelCase).
// PostgreSQL uses snake_case by convention; JavaScript/TypeScript uses camelCase.
function toCourseResponse(row: CourseRow): CourseResponse {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    duration: row.duration,
    level: row.level,
    category: row.category,
  }
}

function toLessonResponse(row: LessonRow): LessonResponse {
  return {
    id: row.id,
    courseId: row.course_id,
    title: row.title,
    orderIndex: row.order_index,
    duration: row.duration,
  }
}

export async function getAllCourses(): Promise<CourseResponse[]> {
  const result = await db.query<CourseRow>('SELECT * FROM courses ORDER BY id')
  return result.rows.map(toCourseResponse)
}

export async function getCourseById(id: string): Promise<CourseDetailResponse> {
  const courseResult = await db.query<CourseRow>(
    'SELECT * FROM courses WHERE id = $1',
    [id],
  )

  if (courseResult.rows.length === 0) {
    throw new AppError(404, `Course '${id}' not found`)
  }

  const lessonsResult = await db.query<LessonRow>(
    'SELECT * FROM lessons WHERE course_id = $1 ORDER BY order_index',
    [id],
  )

  return {
    ...toCourseResponse(courseResult.rows[0]),
    lessons: lessonsResult.rows.map(toLessonResponse),
  }
}
