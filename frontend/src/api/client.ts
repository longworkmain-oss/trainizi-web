// Base API client — wraps fetch with:
//  1. A consistent base URL
//  2. Automatic JSON headers
//  3. Auth token injection (reads token from localStorage)
//  4. Consistent error handling

const BASE_URL = '/api'

function getToken(): string | null {
  return localStorage.getItem('token')
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: unknown
  requiresAuth?: boolean
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = 'GET', body, requiresAuth = false } = options

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  // Attach the JWT token if this route requires authentication
  if (requiresAuth) {
    const token = getToken()
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || `Request failed (${response.status})`)
  }

  // 204 No Content has no body to parse
  if (response.status === 204) return undefined as T

  return response.json()
}
