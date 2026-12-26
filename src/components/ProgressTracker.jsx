import { useState, useEffect } from 'react'
import Milestones from './Milestones.jsx'
import { getAddiction, CURRENCY } from '../data/addictions.js'
import { getTimeSince, daysBetween } from '../utils/time.js'
import { useLanguage, count, word } from '../i18n/useLanguage.js'

const DAY = [['day', 'days'], ['dan', 'dana', 'dana']]

// "Your journey so far": what every Day Zero added up to, so a slip doesn't feel like losing it all.
// Only shown once there's at least one earlier streak.
function JourneyHistory({ pastStreaks, currentDays }) {
  const { t, lang } = useLanguage()
  if (!pastStreaks?.length) return null
  const plural = (n) => count(n, ...DAY, lang)

  const pastDays = pastStreaks.map((streak) => daysBetween(streak.start, streak.end))
  const longest = Math.max(currentDays, ...pastDays)
  const isCurrentLongest = currentDays > Math.max(...pastDays)
  const total = currentDays + pastDays.reduce((sum, days) => sum + days, 0)

  return (
    <div className="card journey">
      <h2>{t('Your journey so far', 'Tvoj put do sada')}</h2>
      <p className="journey-note">
        {t("A slip doesn't erase these days. They all still count.", 'Pad ne briše ove dane. Svaki od njih se i dalje računa.')}
      </p>
      <div className="journey-stats">
        <div>
          <span className="journey-value">{plural(longest)}</span>
          <span className="journey-label">
            {t('longest streak', 'najduže zaredom')}
            {isCurrentLongest ? t(' (this one!)', ' (ovaj!)') : ''}
          </span>
        </div>
        <div>
          <span className="journey-value">{plural(total)}</span>
          <span className="journey-label">{t('free in total', 'sveukupno')}</span>
        </div>
        <div>
          <span className="journey-value">{pastStreaks.length + 1}</span>
          <span className="journey-label">{t('Day Zeros started', 'novih početaka')}</span>
        </div>
      </div>
    </div>
  )
}

// One box of the live counter, e.g. "12 days".
function TimeBox({ value, label }) {
  return (
    <div className="time-box">
      <span className="time-value">{value}</span>
      <span className="time-label">{label}</span>
    </div>
  )
}

// Shows the live counter, money saved and milestones for the saved profile.
function ProgressTracker({ profile, onRestart, onEdit }) {
  const { t, lang } = useLanguage()
  const [now, setNow] = useState(() => new Date())

  // Update "now" every second so the counter ticks live.
  // The cleanup function stops the timer when the user leaves the page.
  useEffect(() => {
    const timerId = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timerId)
  }, [])

  const time = getTimeSince(profile.startDate, now)
  const addiction = getAddiction(profile.addictionId)
  const moneySaved = (time.totalDays * profile.dailyCost).toFixed(2)

  function handleRestart() {
    const confirmed = window.confirm(
      t(
        "Start a new Day Zero? A slip doesn't erase what you've learned. It's part of recovery.",
        'Krenuti od novog Dana nula? Pad ne briše ništa od naučenog. I to je dio oporavka.',
      ),
    )
    if (confirmed) onRestart()
  }

  return (
    <div className="tracker">
      <div className="card counter-card">
        <p className="counter-label">
          {t(`Free from ${t(addiction.phrase)} for`, `Bez ${t(addiction.phrase)} već`)}
        </p>
        <div className="time-grid">
          <TimeBox value={time.days} label={word(time.days, ['day', 'days'], ['dan', 'dana', 'dana'], lang)} />
          <TimeBox value={time.hours} label={word(time.hours, ['hour', 'hours'], ['sahat', 'sahata', 'sahati'], lang)} />
          <TimeBox value={time.minutes} label={word(time.minutes, ['minute', 'minutes'], ['minuta', 'minute', 'minuta'], lang)} />
          <TimeBox value={time.seconds} label={word(time.seconds, ['second', 'seconds'], ['sekunda', 'sekunde', 'sekundi'], lang)} />
        </div>
      </div>

      <div className="card stat">
        <span className="stat-value">
          {moneySaved} {CURRENCY}
        </span>
        <span className="stat-label">{t('money saved so far', 'ušteđeno do sada')}</span>
      </div>

      <JourneyHistory pastStreaks={profile.pastStreaks} currentDays={time.days} />

      <Milestones daysClean={time.days} />

      <div className="actions tracker-actions">
        <button type="button" className="button secondary" onClick={onEdit}>
          {t('Edit details', 'Izmijeni podatke')}
        </button>
        <button type="button" className="button secondary" onClick={handleRestart}>
          {t('I slipped: start a new Day Zero', 'Omaklo mi se: krećem ispočetka')}
        </button>
      </div>
    </div>
  )
}

export default ProgressTracker
