import { useEffect } from 'react'
import { useAuth } from '../auth/useAuth.js'
import { useLanguage } from '../i18n/useLanguage.js'
import SteadyText from './SteadyText.jsx'

// How many Esc presses, and how fast, count as "get me out of here".
const PRESSES = 3
const WITHIN_MS = 1500

// "Quick exit" in the top bar, for anyone who needs DayZero off the screen in
// a hurry, with or without an account (see quickExit in AuthContext).
// Pressing Esc three times quickly does the same, from any page.
function QuickExit() {
  const { user, ready, quickExit } = useAuth()
  const { t } = useLanguage()
  const active = ready // shown once we know whether someone is logged in

  useEffect(() => {
    if (!active) return
    let presses = []
    function onKey(event) {
      if (event.key !== 'Escape') return
      const now = Date.now()
      presses = [...presses.filter((time) => now - time < WITHIN_MS), now]
      if (presses.length >= PRESSES) quickExit()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [active, quickExit])

  if (!active) return null

  return (
    <button
      type="button"
      className="quick-exit"
      onClick={quickExit}
      title={
        user
          ? t(
              'Logs you out, clears DayZero from this browser and opens Google. Shortcut: press Esc 3 times.',
              'Odjavljuje te, briše DayZero iz ovog pretraživača i otvara Google. Prečica: pritisni Esc 3 puta.',
            )
          : t(
              'Clears DayZero from this browser and opens Google. Shortcut: press Esc 3 times.',
              'Briše DayZero iz ovog pretraživača i otvara Google. Prečica: pritisni Esc 3 puta.',
            )
      }
    >
      <SteadyText en="Quick exit" bs="Brzi izlaz" />
    </button>
  )
}

export default QuickExit
