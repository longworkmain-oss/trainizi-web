import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { fetchCourse } from '../api/courses'
import { CourseDetail } from '../types'

export function CourseDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [course, setCourse] = useState<CourseDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    fetchCourse(id)
      .then(setCourse)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="status-screen">Loading...</div>
  if (error) return <div className="status-screen status-screen--error">{error}</div>
  if (!course) return null

  return (
    <div className="page">
      <div className="course-detail__header">
        <span className={`badge badge--level badge--${course.level}`}>{course.level}</span>
        <span className="badge badge--category">{course.category}</span>
        <h1>{course.title}</h1>
        <p className="course-detail__description">{course.description}</p>
        <p className="course-detail__meta">{course.duration} · {course.lessons.length} lessons</p>

        {/* TODO: Ticket TRZ-23 — add Enroll button here, connected to enrollments API */}
        <button className="btn btn--primary" disabled title="Enroll feature coming in TRZ-23">
          Enroll (not yet implemented)
        </button>
      </div>

      <div className="lesson-list">
        <h2>Lessons</h2>
        {course.lessons.map((lesson, i) => (
          <div key={lesson.id} className="lesson-item">
            <span className="lesson-item__number">{i + 1}</span>
            <div className="lesson-item__info">
              <span className="lesson-item__title">{lesson.title}</span>
              <span className="lesson-item__duration">{lesson.duration}</span>
            </div>
            {/* TODO: Ticket TRZ-32 — add completion checkbox here */}
          </div>
        ))}
      </div>
    </div>
  )
}
