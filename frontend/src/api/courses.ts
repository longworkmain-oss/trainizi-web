import { apiRequest } from './client'
import { Course, CourseDetail } from '../types'

export function fetchCourses(): Promise<Course[]> {
  return apiRequest<Course[]>('/courses')
}

export function fetchCourse(id: string): Promise<CourseDetail> {
  return apiRequest<CourseDetail>(`/courses/${id}`)
}
