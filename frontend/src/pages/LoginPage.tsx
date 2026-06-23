// ─── TODO: Ticket TRZ-22 ─────────────────────────────────────────────────────
//
// This page is a shell. Build the login form here.
//
// What it needs:
//  - Email input + Password input + Submit button
//  - On submit: call useAuth().login(email, password)
//  - On success: redirect to "/" using useNavigate()
//  - On error: display the error message below the form
//  - Link to /register at the bottom ("Don't have an account?")
//
// The useAuth hook is in src/context/AuthContext.tsx.

export function LoginPage() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Log in</h1>
        <p className="auth-card__hint">
          This page is not implemented yet. See ticket TRZ-22.
        </p>
      </div>
    </div>
  )
}
