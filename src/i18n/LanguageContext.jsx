import { isValidElement, useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './useLanguage.js'

// DayZero speaks English and Bosnian (standard Bosnian, Latin script, ijekavian,
// informal "ti"). How to translate something:
//   in a page:      t('Find support', 'Pronađi podršku')
//   in a data file: title: { en: 'Good news', bs: 'Dobre vijesti' }, then t(scene.title)
// Anything without a Bosnian version simply shows in English.

export const LANGUAGES = [
  { id: 'bs', label: 'BS', name: 'Bosanski' },
  { id: 'en', label: 'EN', name: 'English' },
]

// The language choice is a setting for this device: it's kept when logging out
// and is not part of the account data.
const STORAGE_KEY = 'dayzero-language'

function startingLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGUAGES.some((language) => language.id === saved)) return saved
  } catch {
    // Storage can be blocked; fall back to the browser's language.
  }
  // Bosnian, Croatian, Serbian and Montenegrin readers start in Bosnian.
  const browser = (navigator.languages?.[0] ?? navigator.language ?? '').toLowerCase()
  return /^(bs|hr|sr|sh|cnr)\b/.test(browser) ? 'bs' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(startingLanguage)

  function setLang(next) {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Not saved; it still applies until the page is closed.
    }
  }

  // Lets screen readers and the browser know which language the page is in.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => {
    // t('English', 'Bosanski') or t({ en, bs }).
    function t(english, bosnian) {
      // A { en, bs } pair (not a piece of JSX, which is also an object).
      if (english && typeof english === 'object' && !isValidElement(english) && 'en' in english) {
        return english[lang] ?? english.en
      }
      return lang === 'bs' && bosnian != null ? bosnian : english
    }
    // For dates and numbers: toLocaleDateString(locale, …)
    const locale = lang === 'bs' ? 'bs-BA' : 'en-GB'
    return { lang, setLang, t, locale }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
