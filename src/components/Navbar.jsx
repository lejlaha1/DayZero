import { useLayoutEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import QuickExit from './QuickExit.jsx'
import LanguageSwitch from './LanguageSwitch.jsx'
import SteadyText from './SteadyText.jsx'
import { useLanguage } from '../i18n/useLanguage.js'

// The list of pages in the menu. Adding a page = adding one object here.
const links = [
  { to: '/', label: { en: 'Home', bs: 'Početna' } },
  { to: '/progress', label: { en: 'My Progress', bs: 'Moj napredak' } },
  { to: '/cravings', label: { en: 'Craving Help', bs: 'Kad dođe kriza' } },
  { to: '/experience-room', label: { en: 'Experience Room', bs: 'Soba za vježbu' } },
  { to: '/quiet-room', label: { en: 'Quiet Room', bs: 'Mirna soba' } },
  { to: '/support', label: { en: 'Find Support', bs: 'Pronađi pomoć' } },
  { to: '/community', label: { en: 'Community', bs: 'Zajednica' } },
]

// Extra room kept free so the menu never ends up touching the buttons.
const BREATHING_ROOM = 24

// Does everything fit on one line? If not, the menu moves to its own row under
// the logo and buttons, where its links can wrap neatly instead of squeezing.
// Also shares the bar's height as --navbar-height, so the home page photo
// (which the bar floats over) can keep its text below the bar.
function useNavbarLayout(lang) {
  const header = useRef(null)
  const logo = useRef(null)
  const nav = useRef(null)
  const end = useRef(null)
  const [stacked, setStacked] = useState(false)

  useLayoutEffect(() => {
    function measure() {
      if (!header.current || !nav.current) return
      const bar = getComputedStyle(header.current)
      const padding = parseFloat(bar.paddingLeft) + parseFloat(bar.paddingRight)
      const gap = parseFloat(bar.columnGap) || 0
      // The menu's width on one line: its links (which never wrap inside) plus the gaps between them.
      const items = [...nav.current.children]
      const linkGap = parseFloat(getComputedStyle(nav.current).columnGap) || 0
      const menu = items.reduce((sum, item) => sum + item.offsetWidth, 0) + linkGap * (items.length - 1)
      const needed = padding + logo.current.offsetWidth + menu + end.current.offsetWidth + gap * 2 + BREATHING_ROOM
      setStacked(needed > header.current.clientWidth)
      document.documentElement.style.setProperty('--navbar-height', `${header.current.offsetHeight}px`)
    }

    measure()
    // Runs again when the window is resized, or the buttons change (e.g. after logging in).
    const observer = new ResizeObserver(measure)
    observer.observe(header.current)
    observer.observe(end.current)
    observer.observe(nav.current) // e.g. after switching language, the words change width
    return () => observer.disconnect()
  }, [lang]) // measured again when the language changes

  return { header, logo, nav, end, stacked }
}

// overlay = see-through, floating over the home page photo.
function Navbar({ overlay = false }) {
  const { user, ready } = useAuth()
  const { lang } = useLanguage()
  const { header, logo, nav, end, stacked } = useNavbarLayout(lang)

  const classes = ['navbar']
  if (overlay) classes.push('navbar--overlay')
  if (stacked) classes.push('navbar--stacked')

  return (
    <header ref={header} className={classes.join(' ')}>
      <NavLink ref={logo} to="/" className="logo">
        Day<span>Zero</span>
      </NavLink>

      <nav ref={nav}>
        {links.map((link) => (
          // NavLink automatically adds the "active" class to the current page
          <NavLink key={link.to} to={link.to} end={link.to !== '/community'} className="nav-link">
            <SteadyText {...link.label} />
          </NavLink>
        ))}
      </nav>

      <div ref={end} className="nav-end">
        <LanguageSwitch />

        <NavLink to="/account" className="nav-link">
          {ready && user ? <SteadyText en="My account" bs="Moj račun" /> : <SteadyText en="Log in" bs="Prijava" />}
        </NavLink>

        {/* Always-visible shortcut for someone in a hard moment */}
        <NavLink to="/cravings" className="button help-now">
          <SteadyText en="I need help now" bs="Treba mi pomoć odmah" />
        </NavLink>

        {/* Only when logged in: leave and clear everything in one tap */}
        <QuickExit />
      </div>
    </header>
  )
}

export default Navbar
