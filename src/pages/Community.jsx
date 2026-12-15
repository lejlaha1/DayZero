import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import AuthorLine from '../components/AuthorLine.jsx'
import JourneyBadge from '../components/JourneyBadge.jsx'
import { POST_KINDS, getKind, LIMITS, listPosts, createPost, friendlyCommunityError } from '../utils/community.js'

// Community: people share their experiences, advice and journey.
// Anyone can read; posting needs an account and a pen name (set on the Account page).

// Reminder shown at the top: the forum is not the place to wait for help in a crisis.
function CrisisNote() {
  return (
    <p className="community-crisis">
      In a hard moment right now? Don’t wait for a reply here. <Link to="/cravings">Get help with a craving</Link> or{' '}
      <Link to="/support">find someone to talk to</Link>.
    </p>
  )
}

function Composer({ onPosted, onCancel }) {
  const { user, communityProfile } = useAuth()
  const [kind, setKind] = useState('experience')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (title.trim().length < LIMITS.title[0]) {
      setError('Give your post a short title.')
      return
    }
    if (!body.trim()) {
      setError('Write a few words before posting.')
      return
    }
    setBusy(true)
    try {
      const { id } = await createPost(user.id, { kind, title, body })
      onPosted(id)
    } catch (err) {
      setError(friendlyCommunityError(err))
      setBusy(false)
    }
  }

  return (
    <form className="card form composer" onSubmit={handleSubmit}>
      <h2>Share with the community</h2>
      <p className="composer-as">
        Posting as <strong>{communityProfile.display_name}</strong>
        {communityProfile.share_progress && (
          <>
            {' · '}
            <JourneyBadge journey={communityProfile.journey} />
          </>
        )}{' '}
        · <Link to="/account">change</Link>
      </p>

      <fieldset className="composer-kinds">
        <legend>What are you sharing?</legend>
        {POST_KINDS.map((option) => (
          <button
            key={option.id}
            type="button"
            className="filter-chip"
            aria-pressed={kind === option.id}
            onClick={() => setKind(option.id)}
          >
            {option.label}
          </button>
        ))}
      </fieldset>

      <label htmlFor="post-title">Title</label>
      <input
        id="post-title"
        type="text"
        maxLength={LIMITS.title[1]}
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder={
          {
            experience: 'e.g. My first weekend without drinking',
            advice: 'e.g. What helps me when a craving hits at night',
            journey: 'e.g. Three months in: what changed',
            question: 'e.g. How do you handle friends who still smoke?',
          }[kind]
        }
      />

      <label htmlFor="post-body">Your words</label>
      <textarea
        id="post-body"
        rows={8}
        maxLength={LIMITS.body}
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />
      <p className="account-hint">
        {body.length}/{LIMITS.body} · Please leave out real names, places and anything that could identify you or
        others.
      </p>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <div className="actions">
        <button type="button" className="button secondary" onClick={onCancel} disabled={busy}>
          Cancel
        </button>
        <button type="submit" className="button" disabled={busy}>
          {busy ? 'Posting…' : 'Post'}
        </button>
      </div>
    </form>
  )
}

// What to show instead of the "Write a post" button for people who can't post yet.
function JoinPrompt() {
  const { user, communityLoaded } = useAuth()
  if (!user)
    return (
      <p className="community-join">
        <Link to="/account">Log in or create an account</Link> to share your own story and reply to others.
      </p>
    )
  if (!communityLoaded) return null
  return (
    <p className="community-join">
      <Link to="/account">Choose a pen name</Link> to start posting. You can also share your progress there.
    </p>
  )
}

function PostCard({ post }) {
  const replies = post.replies?.[0]?.count ?? 0
  const excerpt = post.body.length > 220 ? `${post.body.slice(0, 220).trimEnd()}…` : post.body
  return (
    <Link to={`/community/${post.id}`} className="post-card">
      <span className="tag">{getKind(post.kind).label}</span>
      <h3>{post.title}</h3>
      <p className="post-excerpt">{excerpt}</p>
      <AuthorLine author={post.author} createdAt={post.created_at} />
      <span className="post-replies">
        {replies === 0 ? 'No replies yet' : `${replies} ${replies === 1 ? 'reply' : 'replies'}`}
      </span>
    </Link>
  )
}

function Community() {
  const { accountsEnabled, user, ready, communityProfile } = useAuth()
  const navigate = useNavigate()
  const [kind, setKind] = useState(null)
  const [posts, setPosts] = useState(null)
  const [error, setError] = useState('')
  const [writing, setWriting] = useState(false)

  useEffect(() => {
    if (!accountsEnabled) return
    let cancelled = false
    listPosts(kind).then(
      (rows) => {
        if (cancelled) return
        setPosts(rows)
        setError('')
      },
      (err) => {
        if (!cancelled) setError(friendlyCommunityError(err))
      },
    )
    return () => {
      cancelled = true
    }
  }, [accountsEnabled, kind])

  if (!accountsEnabled) {
    return (
      <section className="page">
        <h1>Community</h1>
        <p className="subtitle">The Community needs accounts to be connected, and they aren’t yet.</p>
      </section>
    )
  }

  const canPost = ready && user && communityProfile

  return (
    <section className="page community">
      <h1>You’re not alone.</h1>
      <p className="subtitle">
        Experiences, advice and journeys from people walking the same road. Read freely, share when you’re ready.
      </p>

      <CrisisNote />

      {writing && canPost ? (
        <Composer onPosted={(id) => navigate(`/community/${id}`)} onCancel={() => setWriting(false)} />
      ) : canPost ? (
        <div className="community-write">
          <button type="button" className="button" onClick={() => setWriting(true)}>
            Write a post
          </button>
        </div>
      ) : (
        ready && <JoinPrompt />
      )}

      <div className="filters" role="group" aria-label="Show">
        <button type="button" className="filter-chip" aria-pressed={kind === null} onClick={() => setKind(null)}>
          All
        </button>
        {POST_KINDS.map((option) => (
          <button
            key={option.id}
            type="button"
            className="filter-chip"
            aria-pressed={kind === option.id}
            onClick={() => setKind(option.id)}
          >
            {option.plural}
          </button>
        ))}
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {!error && posts === null && <p className="no-results">Loading…</p>}
      {posts?.length === 0 && (
        <p className="no-results">
          Nothing here yet. {canPost ? 'Your words could be the first someone reads tonight.' : ''}
        </p>
      )}

      <div className="post-list">
        {posts?.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}

export default Community
