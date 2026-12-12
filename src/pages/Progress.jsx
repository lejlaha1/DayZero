import { useState } from 'react'
import SetupForm from '../components/SetupForm.jsx'
import ProgressTracker from '../components/ProgressTracker.jsx'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage.js'

// My Progress page: shows the setup form for new users, or the progress tracker.
function Progress() {
  // The function inside useState runs only once, when the page first loads.
  const [profile, setProfile] = useState(() => loadData(STORAGE_KEYS.profile, null))
  const [isEditing, setIsEditing] = useState(false)

  function handleSave(newProfile) {
    saveData(STORAGE_KEYS.profile, newProfile)
    setProfile(newProfile)
    setIsEditing(false)
  }

  function handleRestart() {
    handleSave({ ...profile, startDate: new Date().toISOString() })
  }

  return (
    <section className="page">
      <h1>{profile ? 'Every day counts.' : 'Start your Day Zero.'}</h1>
      <p className="subtitle">
        {profile
          ? 'Your progress, counted quietly.'
          : 'Tell us a little, and DayZero will count every day with you. No account needed.'}
      </p>

      {!profile || isEditing ? (
        <SetupForm
          initialProfile={profile}
          onSave={handleSave}
          onCancel={profile ? () => setIsEditing(false) : null}
        />
      ) : (
        <ProgressTracker
          profile={profile}
          onRestart={handleRestart}
          onEdit={() => setIsEditing(true)}
        />
      )}
    </section>
  )
}

export default Progress
