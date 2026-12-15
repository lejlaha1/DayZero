import JourneyBadge from './JourneyBadge.jsx'
import { timeAgo } from '../utils/time.js'

// "QuietRiver · Day 42 free from alcohol · 3 hours ago"
function AuthorLine({ author, createdAt, detailed = false }) {
  return (
    <p className="author-line">
      <strong className="author-name">{author?.display_name ?? 'Former member'}</strong>
      {author?.share_progress && <JourneyBadge journey={author.journey} detailed={detailed} />}
      <time dateTime={createdAt}>{timeAgo(createdAt)}</time>
    </p>
  )
}

export default AuthorLine
