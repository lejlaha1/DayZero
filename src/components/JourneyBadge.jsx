import { getAddiction } from '../data/addictions.js'
import { daysBetween } from '../utils/time.js'
import { useLanguage, count } from '../i18n/useLanguage.js'

// The small line next to a pen name for people who share their progress,
// e.g. "Day 42 free from alcohol · longest streak 60 days".
function JourneyBadge({ journey, detailed = false }) {
  const { t, lang } = useLanguage()
  if (!journey?.startDate) return null
  const plural = (n) => count(n, ['day', 'days'], ['dan', 'dana', 'dana'], lang)

  const days = daysBetween(journey.startDate, new Date())
  const addiction = getAddiction(journey.addictionId)
  const longest = Math.max(days, journey.pastLongest ?? 0)
  const total = days + (journey.pastTotal ?? 0)

  return (
    <span className="journey-badge">
      <span className="journey-badge-day">
        {t('Day', 'Dan')} {days}
      </span>{' '}
      {t('free from', 'bez')} {t(addiction.phrase)}
      {detailed && (journey.restarts ?? 0) > 0 && (
        <>
          {' · '}
          {t(`longest streak ${plural(longest)} · ${plural(total)} in total`, `najduže zaredom ${plural(longest)} · ukupno ${plural(total)}`)}
        </>
      )}
    </span>
  )
}

export default JourneyBadge
