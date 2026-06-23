import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User } from '../types'

// ─── TODO: Ticket TRZ-22 ─────────────────────────────────────────────────────
//
// This context is a shell. The structure is here; the logic is not.
//
// What to implement:
//  1. On app load, read the token from localStorage and call GET /auth/me
//     to restore the logged-in user (so refresh doesn't log them out)
//  2. login() — call POST /auth/login, save token to localStorage, set user
//  3. logout() — remove token from localStorage, clear user
//  4. register() — call POST /auth/register, then auto-login
//
// The api functions you need are already in src/api/auth.ts.

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (email: string, password: string, fullName: string) => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO (TRZ-22): read token from localStorage → GET /auth/me → setUser(result)
    setUser(null)
    setLoading(false)
  }, [])

  async function login(_email: string, _password: string) {
    // TODO: implement — call api/auth.ts login(), save token, set user
    throw new Error('Not implemented yet — see ticket TRZ-22')
  }

  function logout() {
    // TODO: implement — remove token from localStorage, clear user
  }

  async function register(_email: string, _password: string, _fullName: string) {
    // TODO: implement — call api/auth.ts register(), then login
    throw new Error('Not implemented yet — see ticket TRZ-22')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
