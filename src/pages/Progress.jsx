import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import JourneyBadge from '../components/JourneyBadge.jsx'
import SetupForm from '../components/SetupForm.jsx'
import ProgressTracker from '../components/ProgressTracker.jsx'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage.js'

// Under the tracker: invites people to share their progress in the Community
// (only possible with an account), or shows that it's being shared.
function SharePrompt() {
  const { communityProfile, communityLoaded } = useAuth()
  if (!communityLoaded) return null

  if (communityProfile?.share_progress)
    return (
      <div className="card share-prompt">
        <p>
          Shared in the Community as <strong>{communityProfile.display_name}</strong>:{' '}
          <JourneyBadge journey={communityProfile.journey} detailed />
        </p>
        <p className="share-prompt-links">
          <Link to="/community">Visit the Community</Link> · <Link to="/account">Stop sharing</Link>
        </p>
      </div>
    )

  return (
    <div className="card share-prompt">
      <h2>Share your journey</h2>
      <p>
        Your progress is only visible to you. If you like, you can show it next to a pen name in the Community, to
        encourage others and be encouraged.
      </p>
      <Link to="/account" className="button secondary">
        {communityProfile ? 'Share my progress' : 'Join the Community'}
      </Link>
    </div>
  )
}

// Shown instead of the tracker to people who aren't logged in.
function ProgressGate() {
  const { accountsEnabled } = useAuth()
  return (
    <section className="page page--centered">
      <h1>Start your Day Zero.</h1>
      <p className="subtitle">Count every day, kept privately in your own account.</p>
      <div className="card share-prompt">
        {accountsEnabled ? (
          <>
            <p>
              Your progress is kept with your account, so it stays yours and follows you to any device. If you
              like, you can also show it in the Community.
            </p>
            <Link to="/account" className="button">
              Log in or create an account
            </Link>
          </>
        ) : (
          <p>Accounts aren’t switched on yet, so progress tracking isn’t available.</p>
        )}
      </div>
    </section>
  )
}

// My Progress page: only for people who are logged in.
function Progress() {
  const { user, ready } = useAuth()
  if (!ready) return <section className="page page--centered" aria-busy="true" />
  if (!user) return <ProgressGate />
  return <ProgressTracking />
}

// The setup form for new users, or the progress tracker.
function ProgressTracking() {
  // The function inside useState runs only once, when the page first loads.
  const [profile, setProfile] = useState(() => loadData(STORAGE_KEYS.profile, null))
  const [isEditing, setIsEditing] = useState(false)

  // Merge into the existing profile, so editing details keeps the streak history.
  function handleSave(changes) {
    const newProfile = { ...profile, ...changes }
    saveData(STORAGE_KEYS.profile, newProfile)
    setProfile(newProfile)
    setIsEditing(false)
  }

  // A slip: remember the streak that just ended, then start counting again from now.
  function handleRestart() {
    const now = new Date().toISOString()
    const pastStreaks = [...(profile.pastStreaks ?? []), { start: profile.startDate, end: now }]
    handleSave({ startDate: now, pastStreaks })
  }

  // The heading follows what the person is doing: starting, editing, or looking at their progress.
  let title = 'Every day counts.'
  let subtitle = 'Your progress, counted quietly.'
  if (!profile) {
    title = 'Start your Day Zero.'
    subtitle = 'Tell us a little, and DayZero will count every day with you.'
  } else if (isEditing) {
    title = 'Edit your journey.'
    subtitle = 'Change anything here. Your days are counted from the new start time.'
  }

  return (
    <section className="page page--centered">
      <h1>{title}</h1>
      <p className="subtitle">{subtitle}</p>

      {!profile || isEditing ? (
        <SetupForm
          initialProfile={profile}
          onSave={handleSave}
          onCancel={profile ? () => setIsEditing(false) : null}
        />
      ) : (
        <>
          <ProgressTracker
            profile={profile}
            onRestart={handleRestart}
            onEdit={() => setIsEditing(true)}
          />
          <SharePrompt />
        </>
      )}
    </section>
  )
}

export default Progress
