import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import JourneyBadge from './JourneyBadge.jsx'
import { buildJourney, saveMyProfile, friendlyCommunityError, LIMITS } from '../utils/community.js'
import { useLanguage } from '../i18n/useLanguage.js'

// Account page card: choose a pen name for the Community, and whether
// your progress is shown next to it. Nothing is shared until you save.
function CommunitySettings() {
  const { user, communityProfile, setCommunityProfile } = useAuth()
  const { t } = useLanguage()
  const [name, setName] = useState(communityProfile?.display_name ?? '')
  const [share, setShare] = useState(communityProfile?.share_progress ?? false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const preview = buildJourney()
  const [min, max] = LIMITS.name

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSaved(false)
    const trimmed = name.trim()
    if (trimmed.length < min || trimmed.length > max) {
      setError(t(`Choose a pen name between ${min} and ${max} characters.`, `Nadimak treba imati od ${min} do ${max} znakova.`))
      return
    }
    if (trimmed.includes('@')) {
      setError(
        t(
          'Please don’t use your email address. Pick a name that doesn’t identify you.',
          'Molimo ne koristi svoju e-mail adresu. Odaberi ime po kojem te niko ne može prepoznati.',
        ),
      )
      return
    }
    setBusy(true)
    try {
      setCommunityProfile(await saveMyProfile(user.id, { displayName: trimmed, shareProgress: share }))
      setSaved(true)
    } catch (err) {
      setError(t(friendlyCommunityError(err)))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card account-card account-community form" onSubmit={handleSubmit}>
      <h2>{t('Community', 'Zajednica')}</h2>
      <p className="account-community-intro">
        {communityProfile
          ? t('This is how others see you in the Community.', 'Ovako te drugi vide u Zajednici.')
          : t(
              'Join the Community to share your experiences, advice and journey with people who understand.',
              'Pridruži se Zajednici i podijeli iskustva, savjete i svoj put s ljudima koji razumiju.',
            )}
      </p>

      <label htmlFor="pen-name">{t('Pen name', 'Nadimak')}</label>
      <input
        id="pen-name"
        type="text"
        maxLength={max}
        autoComplete="off"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder={t('e.g. QuietRiver', 'npr. TihaRijeka')}
      />
      <p className="account-hint">
        {t(
          'Shown on your posts instead of your email. Pick something that doesn’t identify you.',
          'Prikazuje se na tvojim objavama umjesto e-maila. Odaberi nešto po čemu te niko ne može prepoznati.',
        )}
      </p>

      <label className="check-row">
        <input type="checkbox" checked={share} onChange={(event) => setShare(event.target.checked)} />
        <span>{t('Show my progress next to my name', 'Prikaži moj napredak pored nadimka')}</span>
      </label>
      {share && (
        <p className="account-share-preview">
          {preview ? (
            <>
              {t('Others will see:', 'Drugi će vidjeti:')} <JourneyBadge journey={preview} detailed />
              <br />
              <small>
                {t(
                  'Never your money saved, spending or exact start time. It updates as you go.',
                  'Nikada ušteđeni novac, potrošnju ni tačno vrijeme početka. Ažurira se usput.',
                )}
              </small>
            </>
          ) : (
            <>
              {t(
                <>
                  You haven’t started counting yet. <Link to="/progress">Set up My Progress</Link> and it will show
                  here.
                </>,
                <>
                  Brojanje još nije počelo. <Link to="/progress">Postavi Moj napredak</Link> i pojavit će se ovdje.
                </>,
              )}
            </>
          )}
        </p>
      )}

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {saved && (
        <p className="account-sync" role="status">
          {t('Saved.', 'Sačuvano.')} <Link to="/community">{t('Go to the Community', 'Idi u Zajednicu')}</Link>
        </p>
      )}

      <div className="actions account-actions">
        <button type="submit" className="button" disabled={busy}>
          {busy
            ? t('Saving…', 'Spremam…')
            : communityProfile
              ? t('Save changes', 'Sačuvaj promjene')
              : t('Join the Community', 'Pridruži se Zajednici')}
        </button>
      </div>
    </form>
  )
}

export default CommunitySettings
