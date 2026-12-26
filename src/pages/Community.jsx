import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import AuthorLine from '../components/AuthorLine.jsx'
import JourneyBadge from '../components/JourneyBadge.jsx'
import {
  POST_KINDS,
  getKind,
  LIMITS,
  listPosts,
  createPost,
  loadHidden,
  friendlyCommunityError,
} from '../utils/community.js'
import { useLanguage, count } from '../i18n/useLanguage.js'

// Community: people share their experiences, advice and journey.
// Anyone can read; posting needs an account and a pen name (set on the Account page).

// Reminder shown at the top: the forum is not the place to wait for help in a crisis.
function CrisisNote() {
  const { t } = useLanguage()
  return (
    <p className="community-crisis">
      {t(
        <>
          In a hard moment right now? Don’t wait for a reply here. <Link to="/cravings">Get help with a craving</Link>{' '}
          or <Link to="/support">find someone to talk to</Link>.
        </>,
        <>
          Baš ti je teško u ovom trenutku? Nemoj čekati odgovor ovdje. <Link to="/cravings">Potraži pomoć kad dođe kriza</Link> ili{' '}
          <Link to="/support">nađi nekoga s kim možeš razgovarati</Link>.
        </>,
      )}
    </p>
  )
}

function Composer({ onPosted, onCancel }) {
  const { user, communityProfile } = useAuth()
  const { t } = useLanguage()
  const [kind, setKind] = useState('experience')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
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
      const { id } = await createPost(user.id, { kind, title, body })
      onPosted(id)
    } catch (err) {
      setError(t(friendlyCommunityError(err)))
      setBusy(false)
    }
  }

  return (
    <form className="card form composer" onSubmit={handleSubmit}>
      <h2>{t('Share with the community', 'Podijeli sa zajednicom')}</h2>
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
          {busy ? t('Posting…', 'Objavljujem…') : t('Post', 'Objavi')}
        </button>
      </div>
    </form>
  )
}

// What to show instead of the "Write a post" button for people who can't post yet.
function JoinPrompt() {
  const { user, communityLoaded } = useAuth()
  const { t } = useLanguage()
  if (!user)
    return (
      <p className="community-join">
        {t(
          <>
            <Link to="/account">Log in or create an account</Link> to share your own story and reply to others.
          </>,
          <>
            <Link to="/account">Prijavi se ili napravi račun</Link> da podijeliš svoju priču i odgovaraš drugima.
          </>,
        )}
      </p>
    )
  if (!communityLoaded) return null
  return (
    <p className="community-join">
      {t(
        <>
          <Link to="/account">Choose a pen name</Link> to start posting. You can also share your progress there.
        </>,
        <>
          <Link to="/account">Odaberi nadimak</Link> pa možeš početi pisati. Tamo možeš podijeliti i svoj napredak.
        </>,
      )}
    </p>
  )
}

function PostCard({ post, hidden }) {
  const { t, lang } = useLanguage()
  // Reported by this person: only the title-less stub, so it isn't read by accident.
  if (hidden)
    return (
      <Link to={`/community/${post.id}`} className="post-card post-card--hidden">
        {t('A post you reported is hidden here.', 'Ova objava je sakrivena nakon tvoje prijave.')}
      </Link>
    )
  const replies = post.replies?.[0]?.count ?? 0
  const excerpt = post.body.length > 220 ? `${post.body.slice(0, 220).trimEnd()}…` : post.body
  return (
    <Link to={`/community/${post.id}`} className="post-card">
      <span className="tag">{t(getKind(post.kind).label)}</span>
      <h3>{post.title}</h3>
      <p className="post-excerpt">{excerpt}</p>
      <AuthorLine author={post.author} createdAt={post.created_at} />
      <span className="post-replies">
        {replies === 0
          ? t('No replies yet', 'Još nema odgovora')
          : count(replies, ['reply', 'replies'], ['odgovor', 'odgovora', 'odgovora'], lang)}
      </span>
    </Link>
  )
}

function Community() {
  const { accountsEnabled, user, ready, communityProfile } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [kind, setKind] = useState(null)
  const [posts, setPosts] = useState(null)
  const [error, setError] = useState('')
  const [writing, setWriting] = useState(false)
  const [hiddenIds] = useState(loadHidden)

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
      <section className="page page--centered">
        <h1>{t('Community', 'Zajednica')}</h1>
        <p className="subtitle">
          {t(
            'The Community needs accounts to be connected, and they aren’t yet.',
            'Za Zajednicu su potrebni računi, a oni još nisu uključeni.',
          )}
        </p>
      </section>
    )
  }

  const canPost = ready && user && communityProfile

  return (
    <section className="page page--centered community">
      <h1>{t('You’re not alone.', 'Nismo sami u ovome.')}</h1>
      <p className="subtitle">
        {t(
          'Experiences, advice and journeys from people walking the same road. Read freely, share when you’re ready.',
          'Iskustva i savjeti ljudi koji prolaze kroz isto. Čitaj slobodno, a javi se kad osjetiš da je vrijeme.',
        )}
      </p>

      <CrisisNote />

      {writing && canPost ? (
        <Composer onPosted={(id) => navigate(`/community/${id}`)} onCancel={() => setWriting(false)} />
      ) : canPost ? (
        <div className="community-write">
          <button type="button" className="button" onClick={() => setWriting(true)}>
            {t('Write a post', 'Napiši objavu')}
          </button>
        </div>
      ) : (
        ready && <JoinPrompt />
      )}

      <div className="filters" role="group" aria-label={t('Show', 'Prikaži')}>
        <button type="button" className="filter-chip" aria-pressed={kind === null} onClick={() => setKind(null)}>
          {t('All', 'Sve')}
        </button>
        {POST_KINDS.map((option) => (
          <button
            key={option.id}
            type="button"
            className="filter-chip"
            aria-pressed={kind === option.id}
            onClick={() => setKind(option.id)}
          >
            {t(option.plural)}
          </button>
        ))}
      </div>

      {error && (
        <p className="error" role="alert">
          {t(error)}
        </p>
      )}
      {!error && posts === null && <p className="no-results">{t('Loading…', 'Učitava se…')}</p>}
      {posts?.length === 0 && (
        <p className="no-results">
          {t('Nothing here yet.', 'Ovdje još ništa nema.')}{' '}
          {canPost
            ? t(
                'Your words could be the first someone reads tonight.',
                'Možda baš tvoje riječi neko večeras prve pročita.',
              )
            : ''}
        </p>
      )}

      <div className="post-list">
        {posts?.map((post) => (
          <PostCard key={post.id} post={post} hidden={hiddenIds.includes(post.id)} />
        ))}
      </div>
    </section>
  )
}

export default Community
