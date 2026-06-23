import { apiRequest } from './client'
import { AuthResponse, User } from '../types'

// ─── TODO: Ticket TRZ-22 ─────────────────────────────────────────────────────
// These functions are stubs. They will work once the backend auth module
// (tickets TRZ-11, TRZ-12) is implemented and the frontend auth context
// (ticket TRZ-22) wires them up.

export function register(
  email: string,
  password: string,
  fullName: string,
): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: { email, password, fullName },
  })
}

export function login(email: string, password: string): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: { email, password },
  })
}

export function getMe(): Promise<User> {
  return apiRequest<User>('/auth/me', { requiresAuth: true })
}
