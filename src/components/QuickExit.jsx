import { useEffect } from 'react'
import { useAuth } from '../auth/useAuth.js'
import { useLanguage } from '../i18n/useLanguage.js'

// How many Esc presses, and how fast, count as "get me out of here".
const PRESSES = 3
const WITHIN_MS = 1500

// "Quick exit" in the top bar, for logged-in people who need DayZero off the
// screen in a hurry (see quickExit in AuthContext). Pressing Esc three times
// quickly does the same, from any page.
function QuickExit() {
  const { user, ready, quickExit } = useAuth()
  const { t } = useLanguage()
  const active = ready && user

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
      title={t(
        'Logs you out, clears DayZero from this browser and opens Google. Shortcut: press Esc 3 times.',
        'Odjavljuje te, briše DayZero iz ovog pretraživača i otvara Google. Prečica: pritisni Esc 3 puta.',
      )}
    >
      {t('Quick exit', 'Brzi izlaz')}
    </button>
  )
}

export default QuickExit
