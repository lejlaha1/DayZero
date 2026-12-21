import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/useLanguage.js'

// Shown when the URL doesn't match any page.
function NotFound() {
  const { t } = useLanguage()
  return (
    <section className="page">
      <h1>{t('Page not found', 'Stranica nije pronađena')}</h1>
      <Link to="/" className="button">
        {t('Back to home', 'Nazad na početnu')}
      </Link>
    </section>
  )
}

export default NotFound
