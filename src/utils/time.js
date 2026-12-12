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

// Formats a Date as "YYYY-MM-DDTHH:MM", the format <input type="datetime-local"> expects.
export function toDateTimeInputValue(date) {
  const pad = (number) => String(number).padStart(2, '0')
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}`
  )
}
