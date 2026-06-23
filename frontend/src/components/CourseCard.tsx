import { Link } from 'react-router-dom'
import { Course } from '../types'

interface CourseCardProps {
  course: Course
  isEnrolled?: boolean
}

export function CourseCard({ course, isEnrolled = false }: CourseCardProps) {
  return (
    <div className={`course-card ${isEnrolled ? 'course-card--enrolled' : ''}`}>
      <div className="course-card__header">
        <span className="badge badge--category">{course.category}</span>
        <span className={`badge badge--level badge--${course.level}`}>{course.level}</span>
      </div>
      <h2 className="course-card__title">{course.title}</h2>
      <p className="course-card__description">{course.description}</p>
      <div className="course-card__footer">
        <span className="course-card__duration">{course.duration}</span>
        <Link to={`/courses/${course.id}`} className="btn btn--primary">
          {isEnrolled ? 'Continue' : 'View course'}
        </Link>
      </div>
    </div>
  )
}
