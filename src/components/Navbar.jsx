import { NavLink } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'

// The list of pages in the menu. Adding a page = adding one object here.
const links = [
  { to: '/', label: 'Home' },
  { to: '/progress', label: 'My Progress' },
  { to: '/cravings', label: 'Craving Help' },
  { to: '/experience-room', label: 'Experience Room' },
  { to: '/quiet-room', label: 'Quiet Room' },
  { to: '/support', label: 'Find Support' },
  { to: '/community', label: 'Community' },
]

// overlay = see-through, floating over the home page photo.
function Navbar({ overlay = false }) {
  const { user, ready } = useAuth()

  return (
    <header className={overlay ? 'navbar navbar--overlay' : 'navbar'}>
      <NavLink to="/" className="logo">
        Day<span>Zero</span>
      </NavLink>

      <nav>
        {links.map((link) => (
          // NavLink automatically adds the "active" class to the current page
          <NavLink key={link.to} to={link.to} end={link.to !== '/community'} className="nav-link">
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-end">
        <NavLink to="/account" className="nav-link">
          {ready && user ? 'My account' : 'Log in'}
        </NavLink>

        {/* Always-visible shortcut for someone in a hard moment */}
        <NavLink to="/cravings" className="button help-now">
          I need help now
        </NavLink>
      </div>
    </header>
  )
}

export default Navbar
