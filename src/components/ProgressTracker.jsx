import { useState, useEffect } from 'react'
import Milestones from './Milestones.jsx'
import { getAddiction, CURRENCY } from '../data/addictions.js'
import { getTimeSince, daysBetween } from '../utils/time.js'

const plural = (count) => `${count} ${count === 1 ? 'day' : 'days'}`

// "Your journey so far": what every Day Zero added up to, so a slip doesn't feel like losing it all.
// Only shown once there's at least one earlier streak.
function JourneyHistory({ pastStreaks, currentDays }) {
  if (!pastStreaks?.length) return null

  const pastDays = pastStreaks.map((streak) => daysBetween(streak.start, streak.end))
  const longest = Math.max(currentDays, ...pastDays)
  const isCurrentLongest = currentDays > Math.max(...pastDays)
  const total = currentDays + pastDays.reduce((sum, days) => sum + days, 0)

  return (
    <div className="card journey">
      <h2>Your journey so far</h2>
      <p className="journey-note">A slip doesn't erase these days. They all still count.</p>
      <div className="journey-stats">
        <div>
          <span className="journey-value">{plural(longest)}</span>
          <span className="journey-label">longest streak{isCurrentLongest ? ' (this one!)' : ''}</span>
        </div>
        <div>
          <span className="journey-value">{plural(total)}</span>
          <span className="journey-label">free in total</span>
        </div>
        <div>
          <span className="journey-value">{pastStreaks.length + 1}</span>
          <span className="journey-label">Day Zeros started</span>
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

      <JourneyHistory pastStreaks={profile.pastStreaks} currentDays={time.days} />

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
