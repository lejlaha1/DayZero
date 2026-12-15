import { getAddiction } from '../data/addictions.js'
import { daysBetween } from '../utils/time.js'

const plural = (count) => `${count} ${count === 1 ? 'day' : 'days'}`

// The small line next to a pen name for people who share their progress,
// e.g. "Day 42 free from alcohol · longest streak 60 days".
function JourneyBadge({ journey, detailed = false }) {
  if (!journey?.startDate) return null

  const days = daysBetween(journey.startDate, new Date())
  const addiction = getAddiction(journey.addictionId)
  const longest = Math.max(days, journey.pastLongest ?? 0)
  const total = days + (journey.pastTotal ?? 0)

  return (
    <span className="journey-badge">
      <span className="journey-badge-day">Day {days}</span> free from {addiction.phrase}
      {detailed && (journey.restarts ?? 0) > 0 && (
        <>
          {' · '}longest streak {plural(longest)} · {plural(total)} in total
        </>
      )}
    </span>
  )
}

export default JourneyBadge
