import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import JourneyBadge from './JourneyBadge.jsx'
import { buildJourney, saveMyProfile, friendlyCommunityError, LIMITS } from '../utils/community.js'

// Account page card: choose a pen name for the Community, and whether
// your progress is shown next to it. Nothing is shared until you save.
function CommunitySettings() {
  const { user, communityProfile, setCommunityProfile } = useAuth()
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
      setError(`Choose a pen name between ${min} and ${max} characters.`)
      return
    }
    if (trimmed.includes('@')) {
      setError('Please don’t use your email address. Pick a name that doesn’t identify you.')
      return
    }
    setBusy(true)
    try {
      setCommunityProfile(await saveMyProfile(user.id, { displayName: trimmed, shareProgress: share }))
      setSaved(true)
    } catch (err) {
      setError(friendlyCommunityError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card account-card account-community form" onSubmit={handleSubmit}>
      <h2>Community</h2>
      <p className="account-community-intro">
        {communityProfile
          ? 'This is how others see you in the Community.'
          : 'Join the Community to share your experiences, advice and journey with people who understand.'}
      </p>

      <label htmlFor="pen-name">Pen name</label>
      <input
        id="pen-name"
        type="text"
        maxLength={max}
        autoComplete="off"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="e.g. QuietRiver"
      />
      <p className="account-hint">Shown on your posts instead of your email. Pick something that doesn’t identify you.</p>

      <label className="check-row">
        <input type="checkbox" checked={share} onChange={(event) => setShare(event.target.checked)} />
        <span>Show my progress next to my name</span>
      </label>
      {share && (
        <p className="account-share-preview">
          {preview ? (
            <>
              Others will see: <JourneyBadge journey={preview} detailed />
              <br />
              <small>Never your money saved, spending or exact start time. It updates as you go.</small>
            </>
          ) : (
            <>
              You haven’t started counting yet. <Link to="/progress">Set up My Progress</Link> and it will show here.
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
          Saved. <Link to="/community">Go to the Community</Link>
        </p>
      )}

      <div className="actions account-actions">
        <button type="submit" className="button" disabled={busy}>
          {busy ? 'Saving…' : communityProfile ? 'Save changes' : 'Join the Community'}
        </button>
      </div>
    </form>
  )
}

export default CommunitySettings
