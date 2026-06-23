// ─── TODO: Ticket TRZ-22 ─────────────────────────────────────────────────────
//
// This page is a shell. Build the registration form here.
//
// What it needs:
//  - Full name input + Email input + Password input + Submit button
//  - On submit: call useAuth().register(email, password, fullName)
//  - On success: redirect to "/" using useNavigate()
//  - On error: display the error message below the form
//  - Link to /login at the bottom ("Already have an account?")

export function RegisterPage() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create account</h1>
        <p className="auth-card__hint">
          This page is not implemented yet. See ticket TRZ-22.
        </p>
      </div>
    </div>
  )
}
