import { createContext, useContext } from 'react'

export const LanguageContext = createContext(null)

// In any component: const { t, lang, locale } = useLanguage()
export function useLanguage() {
  return useContext(LanguageContext)
}

// The right word for a number. Bosnian has three forms: 1 dan, 2 dana, 5 dana
// (and 21 dan, 22 dana, 25 dana). word(5, ['day', 'days'], ['dan', 'dana', 'dana'], 'bs') → "dana"
export function word(n, [enOne, enMany], [bsOne, bsFew, bsMany], lang) {
  if (lang !== 'bs') return n === 1 ? enOne : enMany
  const lastDigit = n % 10
  const lastTwo = n % 100
  if (lastDigit === 1 && lastTwo !== 11) return bsOne
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14)) return bsFew
  return bsMany
}

// The number and its word: count(5, ['day', 'days'], ['dan', 'dana', 'dana'], 'bs') → "5 dana"
export function count(n, enForms, bsForms, lang) {
  return `${n} ${word(n, enForms, bsForms, lang)}`
}
