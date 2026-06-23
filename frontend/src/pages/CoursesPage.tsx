import { useState, useEffect } from 'react'
import { CourseCard } from '../components/CourseCard'
import { fetchCourses } from '../api/courses'
import { Course } from '../types'

export function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchCourses()
      .then(setCourses)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="status-screen">Loading courses...</div>
  if (error) return <div className="status-screen status-screen--error">{error}</div>

  return (
    <div className="page">
      <div className="page__header">
        <h1>Course Catalog</h1>
        <p>{courses.length} courses available</p>
      </div>
      <div className="course-grid">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  )
}
