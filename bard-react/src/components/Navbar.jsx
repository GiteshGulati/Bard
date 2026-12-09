import { useState, useCallback } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/authState'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleAboutClick = useCallback((e) => {
    e.preventDefault()
    if (location.pathname === '/') {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
      // After navigation the home page mounts; scroll once the element appears
      setTimeout(() => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [location.pathname, navigate])

  const handleLogout = useCallback(async () => {
    try {
      await logout()
    } catch { /* ignore */ }
    navigate('/')
  }, [logout, navigate])

  function toggleMenu() { setMenuOpen(m => !m) }

  const linkCls = ({ isActive }) =>
    `nav-link text-sm${isActive ? ' font-bold' : ''}`

  return (
    <header
      id="nav"
      style={{ position: 'sticky', top: 0, zIndex: 50, background: '#F2EBE1', borderBottom: '1px solid rgba(0,0,0,0.1)' }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand */}
        <Link to="/" className="font-display" style={{ fontSize: '1.875rem', letterSpacing: '-0.04em', lineHeight: 1, textDecoration: 'none', color: '#000' }}>
          BARD
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center', fontSize: '0.875rem' }} className="desktop-nav">
          <NavLink to="/"          className={linkCls}>Home</NavLink>
          <NavLink to="/blogs"     className={linkCls}>Blog</NavLink>
          <NavLink to="/following" className={linkCls}>Following</NavLink>
          {user && <NavLink to="/post"    className={linkCls}>Post</NavLink>}
          {user && <NavLink to="/profile" className={linkCls}>Profile</NavLink>}
          <a href="/#about" onClick={handleAboutClick} className="nav-link" style={{ fontSize: '0.875rem' }}>About</a>
        </nav>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {!user ? (
            <>
              <Link to="/login" className="nav-link" style={{ fontSize: '0.875rem', fontWeight: 500, display: 'none' }} id="desktop-login">Log In</Link>
              <Link to="/signup"
                className="btn-primary"
                style={{ background: '#000', color: '#fff', fontSize: '0.875rem', fontWeight: 600, padding: '0.5rem 1.25rem', textDecoration: 'none', display: 'none' }}
                id="desktop-signup"
              >Sign Up</Link>
            </>
          ) : (
            <>
              <Link to="/profile" className="nav-link" style={{ fontSize: '0.875rem', fontWeight: 500, display: 'none' }} id="desktop-profile">
                {user.displayName || user.username}
              </Link>
              <button onClick={handleLogout} className="nav-link" style={{ fontSize: '0.875rem', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', display: 'none' }} id="desktop-logout">
                Log Out
              </button>
            </>
          )}
          {user && <Link to="/bookmarks" aria-label="Saved stories" title="Saved stories" style={{ color: '#000', display: 'flex', alignItems: 'center', textDecoration: 'none' }}><span className="material-symbols-outlined" style={{ fontSize: 22 }}>bookmark_border</span></Link>}
          {user && <Link to="/notifications" aria-label="Notifications" title="Notifications" style={{ color: '#000', display: 'flex', alignItems: 'center', textDecoration: 'none' }}><span className="material-symbols-outlined" style={{ fontSize: 22 }}>notifications</span></Link>}
          {user?.role === 'admin' && <Link to="/admin/reports" aria-label="Moderation" title="Moderation" style={{ color: '#000', display: 'flex', alignItems: 'center', textDecoration: 'none' }}><span className="material-symbols-outlined" style={{ fontSize: 22 }}>shield</span></Link>}
          <button id="menu-btn" aria-label="Open menu" onClick={toggleMenu}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>

      {/* Auth-aware desktop links (CSS-driven show/hide) */}
      <style>{`
        @media (min-width: 768px) {
          #desktop-login, #desktop-signup, #desktop-profile, #desktop-logout { display: block !important; }
          #menu-btn { display: none !important; }
          .desktop-nav { display: flex !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ borderTop: '1px solid rgba(0,0,0,0.1)', padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem', background: '#F2EBE1' }}>
          <NavLink to="/"          className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/blogs"     className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Blog</NavLink>
          <NavLink to="/following" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Following</NavLink>
          <a href="/#about" onClick={(e) => { handleAboutClick(e); setMenuOpen(false) }}>About</a>
          {!user ? (
            <>
              <Link to="/login"  onClick={() => setMenuOpen(false)}>Log In</Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}
                className="btn-primary"
                style={{ background: '#000', color: '#fff', textAlign: 'center', padding: '0.5rem', fontWeight: 600, textDecoration: 'none' }}
              >Sign Up</Link>
            </>
          ) : (
            <>
              <NavLink to="/post" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Post</NavLink>
              <NavLink to="/profile" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Profile</NavLink>
              <NavLink to="/bookmarks" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Saved stories</NavLink>
              <NavLink to="/notifications" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Notifications</NavLink>
              {user.role === 'admin' && <NavLink to="/admin/reports" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Moderation</NavLink>}
              <button onClick={() => { handleLogout(); setMenuOpen(false) }} style={{ textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem' }}>Log Out</button>
            </>
          )}
        </div>
      )}
    </header>
  )
}
