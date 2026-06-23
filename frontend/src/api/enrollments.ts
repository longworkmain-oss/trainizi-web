import { apiRequest } from './client'
import { Enrollment } from '../types'

// ─── TODO: Ticket TRZ-23 ─────────────────────────────────────────────────────
// These functions are stubs. They require auth to be working first (TRZ-22).

export function fetchEnrollments(): Promise<Enrollment[]> {
  return apiRequest<Enrollment[]>('/enrollments', { requiresAuth: true })
}

export function enroll(courseId: string): Promise<Enrollment> {
  return apiRequest<Enrollment>('/enrollments', {
    method: 'POST',
    body: { courseId },
    requiresAuth: true,
  })
}

export function unenroll(enrollmentId: string): Promise<void> {
  return apiRequest<void>(`/enrollments/${enrollmentId}`, {
    method: 'DELETE',
    requiresAuth: true,
  })
}
