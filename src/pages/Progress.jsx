import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import JourneyBadge from '../components/JourneyBadge.jsx'
import SetupForm from '../components/SetupForm.jsx'
import ProgressTracker from '../components/ProgressTracker.jsx'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage.js'
import { useLanguage } from '../i18n/useLanguage.js'

// Under the tracker: invites people to share their progress in the Community
// (only possible with an account), or shows that it's being shared.
function SharePrompt() {
  const { communityProfile, communityLoaded } = useAuth()
  const { t } = useLanguage()
  if (!communityLoaded) return null

  if (communityProfile?.share_progress)
    return (
      <div className="card share-prompt">
        <p>
          {t('Shared in the Community as', 'U Zajednici dijeliš kao')} <strong>{communityProfile.display_name}</strong>:{' '}
          <JourneyBadge journey={communityProfile.journey} detailed />
        </p>
        <p className="share-prompt-links">
          <Link to="/community">{t('Visit the Community', 'Idi u Zajednicu')}</Link> ·{' '}
          <Link to="/account">{t('Stop sharing', 'Prestani dijeliti')}</Link>
        </p>
      </div>
    )

  return (
    <div className="card share-prompt">
      <h2>{t('Share your journey', 'Podijeli svoj napredak')}</h2>
      <p>
        {t(
          'Your progress is only visible to you. If you like, you can show it next to a pen name in the Community, to encourage others and be encouraged.',
          'Tvoj napredak vidiš samo ti. Ako želiš, možeš ga pokazati pored nadimka u Zajednici, da ohrabriš druge i da oni ohrabre tebe.',
        )}
      </p>
      <Link to="/account" className="button secondary">
        {communityProfile ? t('Share my progress', 'Podijeli moj napredak') : t('Join the Community', 'Pridruži se Zajednici')}
      </Link>
    </div>
  )
}

// Shown instead of the tracker to people who aren't logged in.
function ProgressGate() {
  const { accountsEnabled } = useAuth()
  const { t } = useLanguage()
  return (
    <section className="page page--centered">
      <h1>{t('Start your Day Zero.', 'Započni svoj Dan nula.')}</h1>
      <p className="subtitle">
        {t('Count every day, kept privately in your own account.', 'Broji svaki dan, a sve ostaje privatno na tvom računu.')}
      </p>
      <div className="card share-prompt">
        {accountsEnabled ? (
          <>
            <p>
              {t(
                'Your progress is kept with your account, so it stays yours and follows you to any device. If you like, you can also show it in the Community.',
                'Tvoj napredak čuva se na tvom računu, pa je samo tvoj i dostupan ti je na svakom uređaju. Ako želiš, možeš ga pokazati i u Zajednici.',
              )}
            </p>
            <Link to="/account" className="button">
              {t('Log in or create an account', 'Prijavi se ili napravi račun')}
            </Link>
          </>
        ) : (
          <p>
            {t(
              'Accounts aren’t switched on yet, so progress tracking isn’t available.',
              'Računi još nisu uključeni, pa praćenje napretka nije dostupno.',
            )}
          </p>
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
  const { t } = useLanguage()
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
  let title = t('Every day counts.', 'Svaki dan je važan.')
  let subtitle = t('Your progress, counted quietly.', 'Tvoj napredak, dan po dan.')
  if (!profile) {
    title = t('Start your Day Zero.', 'Započni svoj Dan nula.')
    subtitle = t(
      'Tell us a little, and DayZero will count every day with you.',
      'Odgovori na par pitanja, a DayZero će s tobom brojati svaki dan.',
    )
  } else if (isEditing) {
    title = t('Edit your journey.', 'Izmijeni podatke.')
    subtitle = t(
      'Change anything here. Your days are counted from the new start time.',
      'Ovdje možeš promijeniti šta god hoćeš. Dani se broje od novog početka.',
    )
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
