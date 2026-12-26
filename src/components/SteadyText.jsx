import { useLanguage } from '../i18n/useLanguage.js'

// Text that takes up the same room in both languages, so nothing around it moves
// when the language is switched. The other language's words sit invisibly behind
// the visible ones (see .steady-text in index.css), and the wider one sets the width.
function SteadyText({ en, bs }) {
  const { lang } = useLanguage()
  return (
    <span className="steady-text" data-other={lang === 'bs' ? en : bs}>
      <span>{lang === 'bs' ? bs : en}</span>
    </span>
  )
}

export default SteadyText
