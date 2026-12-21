import JourneyBadge from './JourneyBadge.jsx'
import { timeAgo } from '../utils/time.js'
import { useLanguage } from '../i18n/useLanguage.js'

// "QuietRiver · Day 42 free from alcohol · 3 hours ago"
function AuthorLine({ author, createdAt, detailed = false }) {
  const { t, lang } = useLanguage()
  return (
    <p className="author-line">
      <strong className="author-name">{author?.display_name ?? t('Former member', 'Obrisan račun')}</strong>
      {author?.share_progress && <JourneyBadge journey={author.journey} detailed={detailed} />}
      <time dateTime={createdAt}>{timeAgo(createdAt, new Date(), lang)}</time>
    </p>
  )
}

export default AuthorLine
