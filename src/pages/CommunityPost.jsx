import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import AuthorLine from '../components/AuthorLine.jsx'
import PostComposer from '../components/PostComposer.jsx'
import ReportPanel from '../components/ReportPanel.jsx'
import {
  getKind,
  LIMITS,
  getPost,
  deletePost,
  listReplies,
  createReply,
  deleteReply,
  report,
  loadHidden,
  setHidden,
  friendlyCommunityError,
} from '../utils/community.js'
import { useLanguage, count } from '../i18n/useLanguage.js'

// One Community post with its replies.

// "Edit" and "Delete" for your own words, "Report" for someone else's.
function ItemActions({ ownerId, onEdit, onDelete, onReport }) {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [state, setState] = useState('idle') // idle | confirm | busy | failed | reporting

  if (!user) return null

  if (user.id === ownerId) {
    if (state === 'confirm')
      return (
        <span className="item-actions">
          {t('Delete for good?', 'Obrisati zauvijek?')}{' '}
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
            {t('Yes, delete', 'Da, obriši')}
          </button>{' '}
          <button type="button" className="link-button" onClick={() => setState('idle')}>
            {t('Keep it', 'Ostavi')}
          </button>
        </span>
      )
    return (
      <span className="item-actions">
        {state === 'failed' && <span className="error">{t('Couldn’t delete. Try again. ', 'Nismo uspjeli obrisati. Pokušaj opet. ')}</span>}
        {onEdit && (
          <>
            <button type="button" className="link-button" onClick={onEdit} disabled={state === 'busy'}>
              {t('Edit', 'Uredi')}
            </button>{' '}
          </>
        )}
        <button type="button" className="link-button" onClick={() => setState('confirm')} disabled={state === 'busy'}>
          {t('Delete', 'Obriši')}
        </button>
      </span>
    )
  }

  if (state === 'reporting') return <ReportPanel onSend={onReport} onCancel={() => setState('idle')} />
  return (
    <span className="item-actions">
      <button type="button" className="link-button" onClick={() => setState('reporting')}>
        {t('Report', 'Prijavi')}
      </button>
    </span>
  )
}

// Stands in for something this person reported, so they don't have to see it again.
function HiddenNotice({ onShow, isPost }) {
  const { t } = useLanguage()
  return (
    <div className="hidden-notice" role="status">
      <p>
        {isPost
          ? t('Thanks for reporting. This post is hidden for you.', 'Hvala na prijavi. Ovu objavu više ne vidiš.')
          : t('Thanks for reporting. This reply is hidden for you.', 'Hvala na prijavi. Ovaj odgovor više ne vidiš.')}
      </p>
      <button type="button" className="link-button" onClick={onShow}>
        {t('Show it anyway', 'Ipak prikaži')}
      </button>
    </div>
  )
}

function ReplyForm({ postId, onReplied }) {
  const { user, ready, communityProfile, communityLoaded } = useAuth()
  const { t } = useLanguage()
  const [body, setBody] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!ready) return null
  if (!user)
    return (
      <p className="community-join">
        {t(
          <>
            <Link to="/account">Log in or create an account</Link> to reply.
          </>,
          <>
            <Link to="/account">Prijavi se ili napravi račun</Link> da odgovoriš.
          </>,
        )}
      </p>
    )
  if (!communityProfile)
    return communityLoaded ? (
      <p className="community-join">
        {t(
          <>
            <Link to="/account">Choose a pen name</Link> to reply.
          </>,
          <>
            <Link to="/account">Odaberi nadimak</Link> da odgovoriš.
          </>,
        )}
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
      setError(t(friendlyCommunityError(err)))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card form reply-form" onSubmit={handleSubmit}>
      <label htmlFor="reply-body">
        {t('Reply as', 'Odgovori kao')} <strong>{communityProfile.display_name}</strong>
      </label>
      <textarea
        id="reply-body"
        rows={4}
        maxLength={LIMITS.reply}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder={t(
          'Share what helped you, or just let them know they’re heard.',
          'Napiši šta je tebi pomoglo, ili samo javi da nisu sami u tome.',
        )}
      />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div className="actions">
        <button type="submit" className="button" disabled={busy || !body.trim()}>
          {busy ? t('Sending…', 'Šaljem…') : t('Reply', 'Odgovori')}
        </button>
      </div>
    </form>
  )
}

function CommunityPost() {
  const { postId } = useParams()
  const { accountsEnabled, user } = useAuth()
  const { t, lang } = useLanguage()
  const navigate = useNavigate()
  const [post, setPost] = useState(undefined) // undefined = loading, null = not found
  const [replies, setReplies] = useState([])
  const [error, setError] = useState('')
  const [hidden, setHiddenIds] = useState(loadHidden)
  const [editing, setEditing] = useState(false)

  function hide(id, isHidden) {
    setHidden(id, isHidden)
    setHiddenIds(loadHidden())
  }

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
      ← {t('All posts', 'Sve objave')}
    </Link>
  )

  if (error || !accountsEnabled)
    return (
      <section className="page page--centered">
        {back}
        <p className="error">
          {error ? t(error) : t('The Community needs accounts to be connected.', 'Za Zajednicu su potrebni računi.')}
        </p>
      </section>
    )
  if (post === undefined) return <section className="page" aria-busy="true" />
  if (post === null)
    return (
      <section className="page page--centered">
        {back}
        <h1>{t('Post not found', 'Objava ne postoji')}</h1>
        <p className="subtitle">
          {t('It may have been deleted by the person who wrote it.', 'Možda ju je autor obrisao.')}
        </p>
      </section>
    )

  return (
    <section className="page community-post">
      {back}

      {hidden.includes(post.id) ? (
        <HiddenNotice isPost onShow={() => hide(post.id, false)} />
      ) : editing ? (
        <PostComposer
          post={post}
          onSaved={(fields) => {
            setPost({ ...post, ...fields })
            setEditing(false)
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <article className="card post-full">
          <span className="tag">{t(getKind(post.kind).label)}</span>
          <h1>{post.title}</h1>
          <AuthorLine author={post.author} createdAt={post.created_at} detailed />
          {post.edited_at && <p className="account-hint">{t('Edited', 'Izmijenjeno')}</p>}
          <div className="post-body">{post.body}</div>
          <ItemActions
            ownerId={post.user_id}
            onEdit={() => setEditing(true)}
            onDelete={async () => {
              await deletePost(post.id)
              navigate('/community')
            }}
            onReport={async (reason, note) => {
              await report(user.id, { postId: post.id, reason, note })
              hide(post.id, true)
            }}
          />
        </article>
      )}

      <h2 className="replies-heading">
        {replies.length === 0
          ? t('No replies yet', 'Još nema odgovora')
          : count(replies.length, ['reply', 'replies'], ['odgovor', 'odgovora', 'odgovora'], lang)}
      </h2>

      <ol className="reply-list">
        {replies.map((reply) => (
          <li key={reply.id} className="reply">
            {hidden.includes(reply.id) ? (
              <HiddenNotice onShow={() => hide(reply.id, false)} />
            ) : (
              <>
                <AuthorLine author={reply.author} createdAt={reply.created_at} />
                <div className="post-body">{reply.body}</div>
                <ItemActions
                  ownerId={reply.user_id}
                  onDelete={async () => {
                    await deleteReply(reply.id)
                    await loadReplies()
                  }}
                  onReport={async (reason, note) => {
                    await report(user.id, { replyId: reply.id, reason, note })
                    hide(reply.id, true)
                  }}
                />
              </>
            )}
          </li>
        ))}
      </ol>

      <ReplyForm postId={post.id} onReplied={loadReplies} />
    </section>
  )
}

export default CommunityPost
