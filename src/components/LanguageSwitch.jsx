import { LANGUAGES } from '../i18n/LanguageContext.jsx'
import { useLanguage } from '../i18n/useLanguage.js'

// "BS · EN" in the top bar.
function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage()
  return (
    <div className="language-switch" role="group" aria-label={t('Language', 'Jezik')}>
      {LANGUAGES.map((language) => (
        <button
          key={language.id}
          type="button"
          lang={language.id}
          aria-pressed={lang === language.id}
          title={language.name}
          onClick={() => setLang(language.id)}
        >
          {language.label}
        </button>
      ))}
    </div>
  )
}

export default LanguageSwitch
