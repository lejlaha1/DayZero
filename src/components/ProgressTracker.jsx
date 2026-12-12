import { useState, useEffect } from 'react'
import Milestones from './Milestones.jsx'
import { getAddiction, CURRENCY } from '../data/addictions.js'
import { getTimeSince } from '../utils/time.js'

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
      "Start a new Day Zero? A slip doesn't erase what you've learned. It's part of recovery.",
    )
    if (confirmed) onRestart()
  }

  return (
    <div className="tracker">
      <div className="card counter-card">
        <p className="counter-label">Free from {addiction.phrase} for</p>
        <div className="time-grid">
          <TimeBox value={time.days} label="days" />
          <TimeBox value={time.hours} label="hours" />
          <TimeBox value={time.minutes} label="minutes" />
          <TimeBox value={time.seconds} label="seconds" />
        </div>
      </div>

      <div className="card stat">
        <span className="stat-value">
          {moneySaved} {CURRENCY}
        </span>
        <span className="stat-label">money saved so far</span>
      </div>

      <Milestones daysClean={time.days} />

      <div className="actions">
        <button type="button" className="button secondary" onClick={onEdit}>
          Edit details
        </button>
        <button type="button" className="button secondary" onClick={handleRestart}>
          I slipped: start a new Day Zero
        </button>
      </div>
    </div>
  )
}

export default ProgressTracker
