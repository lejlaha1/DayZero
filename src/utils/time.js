const MS_PER_SECOND = 1000
const SECONDS_PER_MINUTE = 60
const SECONDS_PER_HOUR = 60 * 60
const SECONDS_PER_DAY = 24 * 60 * 60

// Splits the time between startDate and now into days, hours, minutes and seconds.
export function getTimeSince(startDate, now) {
  const diffMs = Math.max(0, now - new Date(startDate))
  const totalSeconds = Math.floor(diffMs / MS_PER_SECOND)

  return {
    days: Math.floor(totalSeconds / SECONDS_PER_DAY),
    hours: Math.floor((totalSeconds % SECONDS_PER_DAY) / SECONDS_PER_HOUR),
    minutes: Math.floor((totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE),
    seconds: totalSeconds % SECONDS_PER_MINUTE,
    totalDays: totalSeconds / SECONDS_PER_DAY, // with decimals, used for money saved
  }
}

// Whole days between two moments (used for past streaks).
export function daysBetween(start, end) {
  return Math.max(0, Math.floor((new Date(end) - new Date(start)) / (SECONDS_PER_DAY * MS_PER_SECOND)))
}

// Bosnian "prije …" (ago) forms: [one, few (2–4), many]. "prije 1 minutu, 2 minute, 5 minuta".
const BS_AGO = {
  minute: ['minutu', 'minute', 'minuta'],
  hour: ['sahat', 'sahata', 'sahati'],
  day: ['dan', 'dana', 'dana'],
}

function bosnianAgo(n, unit) {
  const [one, few, many] = BS_AGO[unit]
  const lastDigit = n % 10
  const lastTwo = n % 100
  const word = lastDigit === 1 && lastTwo !== 11 ? one : lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14) ? few : many
  return `prije ${n} ${word}`
}

// "just now", "5 minutes ago", "3 days ago", or a date for anything older than a month.
// lang: 'en' or 'bs' ("upravo sada", "prije 5 minuta").
export function timeAgo(date, now = new Date(), lang = 'en') {
  const seconds = Math.max(0, Math.floor((now - new Date(date)) / MS_PER_SECOND))
  const unit = (count, word) =>
    lang === 'bs' ? bosnianAgo(count, word) : `${count} ${word}${count === 1 ? '' : 's'} ago`
  if (seconds < SECONDS_PER_MINUTE) return lang === 'bs' ? 'upravo sada' : 'just now'
  if (seconds < SECONDS_PER_HOUR) return unit(Math.floor(seconds / SECONDS_PER_MINUTE), 'minute')
  if (seconds < SECONDS_PER_DAY) return unit(Math.floor(seconds / SECONDS_PER_HOUR), 'hour')
  if (seconds < 30 * SECONDS_PER_DAY) return unit(Math.floor(seconds / SECONDS_PER_DAY), 'day')
  return new Date(date).toLocaleDateString(lang === 'bs' ? 'bs-BA' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

// Formats a Date as "YYYY-MM-DDTHH:MM", the format <input type="datetime-local"> expects.
export function toDateTimeInputValue(date) {
  const pad = (number) => String(number).padStart(2, '0')
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}`
  )
}
