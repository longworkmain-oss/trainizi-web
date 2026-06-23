import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__brand">Trainizi</Link>
      <div className="navbar__actions">
        {user ? (
          <>
            <span className="navbar__user">{user.fullName}</span>
            <button className="btn btn--ghost" onClick={logout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn--ghost">Log in</Link>
            <Link to="/register" className="btn btn--primary">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  )
}
