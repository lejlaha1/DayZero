import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import JourneyBadge from './JourneyBadge.jsx'
import { POST_KINDS, LIMITS, createPost, updatePost, friendlyCommunityError } from '../utils/community.js'
import { useLanguage } from '../i18n/useLanguage.js'

// Writes a new post, or edits one of your own when `post` is given.
function PostComposer({ post, onPosted, onSaved, onCancel }) {
  const editing = Boolean(post)
  const { user, communityProfile } = useAuth()
  const { t } = useLanguage()
  const [kind, setKind] = useState(post?.kind ?? 'experience')
  const [title, setTitle] = useState(post?.title ?? '')
  const [body, setBody] = useState(post?.body ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (title.trim().length < LIMITS.title[0]) {
      setError(t('Give your post a short title.', 'Dodaj kratak naslov.'))
      return
    }
    if (!body.trim()) {
      setError(t('Write a few words before posting.', 'Napiši nešto prije nego što objaviš.'))
      return
    }
    setBusy(true)
    try {
      if (editing) {
        onSaved(await updatePost(post.id, { kind, title, body }))
      } else {
        const { id } = await createPost(user.id, { kind, title, body })
        onPosted(id)
      }
    } catch (err) {
      setError(t(friendlyCommunityError(err)))
      setBusy(false)
    }
  }

  return (
    <form className="card form composer" onSubmit={handleSubmit}>
      <h2>{editing ? t('Edit your post', 'Uredi objavu') : t('Share with the community', 'Podijeli sa zajednicom')}</h2>
      {!editing && (
        <p className="composer-as">
          {t('Posting as', 'Objavljuješ kao')} <strong>{communityProfile.display_name}</strong>
          {communityProfile.share_progress && (
            <>
              {' · '}
              <JourneyBadge journey={communityProfile.journey} />
            </>
          )}{' '}
          · <Link to="/account">{t('change', 'promijeni')}</Link>
        </p>
      )}

      <fieldset className="composer-kinds">
        <legend>{t('What are you sharing?', 'O čemu pišeš?')}</legend>
        {POST_KINDS.map((option) => (
          <button
            key={option.id}
            type="button"
            className="filter-chip"
            aria-pressed={kind === option.id}
            onClick={() => setKind(option.id)}
          >
            {t(option.label)}
          </button>
        ))}
      </fieldset>

      <label htmlFor="post-title">{t('Title', 'Naslov')}</label>
      <input
        id="post-title"
        type="text"
        maxLength={LIMITS.title[1]}
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder={t(
          {
            experience: { en: 'e.g. My first weekend without drinking', bs: 'npr. Moj prvi vikend bez alkohola' },
            advice: { en: 'e.g. What helps me when a craving hits at night', bs: 'npr. Šta mi pomaže kad me noću uhvati kriza' },
            journey: { en: 'e.g. Three months in: what changed', bs: 'npr. Tri mjeseca poslije: šta se promijenilo' },
            question: {
              en: 'e.g. How do you handle friends who still smoke?',
              bs: 'npr. Kako izlazite na kraj s prijateljima koji još puše?',
            },
          }[kind],
        )}
      />

      <label htmlFor="post-body">{t('Your words', 'Tekst')}</label>
      <textarea
        id="post-body"
        rows={8}
        maxLength={LIMITS.body}
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />
      <p className="account-hint">
        {body.length}/{LIMITS.body} ·{' '}
        {t(
          'Please leave out real names, places and anything that could identify you or others.',
          'Nemoj pisati prava imena, mjesta ni bilo šta po čemu bi se moglo prepoznati tebe ili nekog drugog.',
        )}
      </p>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <div className="actions">
        <button type="button" className="button secondary" onClick={onCancel} disabled={busy}>
          {t('Cancel', 'Odustani')}
        </button>
        <button type="submit" className="button" disabled={busy}>
          {editing
            ? busy
              ? t('Saving…', 'Čuvam…')
              : t('Save changes', 'Sačuvaj izmjene')
            : busy
              ? t('Posting…', 'Objavljujem…')
              : t('Post', 'Objavi')}
        </button>
      </div>
    </form>
  )
}

export default PostComposer
