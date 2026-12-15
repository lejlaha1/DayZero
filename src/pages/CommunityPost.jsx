import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import AuthorLine from '../components/AuthorLine.jsx'
import {
  getKind,
  LIMITS,
  getPost,
  deletePost,
  listReplies,
  createReply,
  deleteReply,
  report,
  friendlyCommunityError,
} from '../utils/community.js'

// One Community post with its replies.

// "Delete" for your own words, "Report" for someone else's.
function ItemActions({ ownerId, onDelete, onReport }) {
  const { user } = useAuth()
  const [state, setState] = useState('idle') // idle | confirm | busy | reported | failed

  if (!user) return null

  if (user.id === ownerId) {
    if (state === 'confirm')
      return (
        <span className="item-actions">
          Delete for good?{' '}
          <button
            type="button"
            className="link-button danger-link"
            onClick={async () => {
              setState('busy')
              try {
                await onDelete()
              } catch {
                setState('failed')
              }
            }}
          >
            Yes, delete
          </button>{' '}
          <button type="button" className="link-button" onClick={() => setState('idle')}>
            Keep it
          </button>
        </span>
      )
    return (
      <span className="item-actions">
        {state === 'failed' && <span className="error">Couldn’t delete. Try again. </span>}
        <button type="button" className="link-button" onClick={() => setState('confirm')} disabled={state === 'busy'}>
          Delete
        </button>
      </span>
    )
  }

  if (state === 'reported') return <span className="item-actions">Thanks, we’ll take a look.</span>
  return (
    <span className="item-actions">
      {state === 'failed' && <span className="error">Couldn’t send. Try again. </span>}
      <button
        type="button"
        className="link-button"
        disabled={state === 'busy'}
        onClick={async () => {
          setState('busy')
          try {
            await onReport()
            setState('reported')
          } catch {
            setState('failed')
          }
        }}
      >
        Report
      </button>
    </span>
  )
}

function ReplyForm({ postId, onReplied }) {
  const { user, ready, communityProfile, communityLoaded } = useAuth()
  const [body, setBody] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!ready) return null
  if (!user)
    return (
      <p className="community-join">
        <Link to="/account">Log in or create an account</Link> to reply.
      </p>
    )
  if (!communityProfile)
    return communityLoaded ? (
      <p className="community-join">
        <Link to="/account">Choose a pen name</Link> to reply.
      </p>
    ) : null

  async function handleSubmit(event) {
    event.preventDefault()
    if (!body.trim()) return
    setBusy(true)
    setError('')
    try {
      await createReply(user.id, postId, body)
      setBody('')
      await onReplied()
    } catch (err) {
      setError(friendlyCommunityError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card form reply-form" onSubmit={handleSubmit}>
      <label htmlFor="reply-body">
        Reply as <strong>{communityProfile.display_name}</strong>
      </label>
      <textarea
        id="reply-body"
        rows={4}
        maxLength={LIMITS.reply}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder="Share what helped you, or just let them know they’re heard."
      />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div className="actions">
        <button type="submit" className="button" disabled={busy || !body.trim()}>
          {busy ? 'Sending…' : 'Reply'}
        </button>
      </div>
    </form>
  )
}

function CommunityPost() {
  const { postId } = useParams()
  const { accountsEnabled, user } = useAuth()
  const navigate = useNavigate()
  const [post, setPost] = useState(undefined) // undefined = loading, null = not found
  const [replies, setReplies] = useState([])
  const [error, setError] = useState('')

  const loadReplies = useCallback(() => listReplies(postId).then(setReplies), [postId])

  useEffect(() => {
    if (!accountsEnabled) return
    let cancelled = false
    Promise.all([getPost(postId), listReplies(postId)]).then(
      ([row, rows]) => {
        if (cancelled) return
        setPost(row)
        setReplies(rows)
      },
      (err) => {
        if (!cancelled) setError(friendlyCommunityError(err))
      },
    )
    return () => {
      cancelled = true
    }
  }, [accountsEnabled, postId])

  const back = (
    <Link to="/community" className="community-back">
      ← All posts
    </Link>
  )

  if (error || !accountsEnabled)
    return (
      <section className="page">
        {back}
        <p className="error">{error || 'The Community needs accounts to be connected.'}</p>
      </section>
    )
  if (post === undefined) return <section className="page" aria-busy="true" />
  if (post === null)
    return (
      <section className="page">
        {back}
        <h1>Post not found</h1>
        <p className="subtitle">It may have been deleted by the person who wrote it.</p>
      </section>
    )

  return (
    <section className="page community-post">
      {back}

      <article className="card post-full">
        <span className="tag">{getKind(post.kind).label}</span>
        <h1>{post.title}</h1>
        <AuthorLine author={post.author} createdAt={post.created_at} detailed />
        <div className="post-body">{post.body}</div>
        <ItemActions
          ownerId={post.user_id}
          onDelete={async () => {
            await deletePost(post.id)
            navigate('/community')
          }}
          onReport={() => report(user.id, { postId: post.id })}
        />
      </article>

      <h2 className="replies-heading">
        {replies.length === 0 ? 'No replies yet' : `${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}`}
      </h2>

      <ol className="reply-list">
        {replies.map((reply) => (
          <li key={reply.id} className="reply">
            <AuthorLine author={reply.author} createdAt={reply.created_at} />
            <div className="post-body">{reply.body}</div>
            <ItemActions
              ownerId={reply.user_id}
              onDelete={async () => {
                await deleteReply(reply.id)
                await loadReplies()
              }}
              onReport={() => report(user.id, { replyId: reply.id })}
            />
          </li>
        ))}
      </ol>

      <ReplyForm postId={post.id} onReplied={loadReplies} />
    </section>
  )
}

export default CommunityPost
