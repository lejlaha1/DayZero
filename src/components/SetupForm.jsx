import { useState } from 'react'
import { addictions, getAddiction, CURRENCY } from '../data/addictions.js'
import { toDateTimeInputValue } from '../utils/time.js'

// Form where the user chooses their addiction, start date and daily spending.
// Used both for first-time setup and for editing (then initialProfile is filled in).
function SetupForm({ initialProfile, onSave, onCancel }) {
  const firstAddiction = addictions[0]

  const [addictionId, setAddictionId] = useState(initialProfile?.addictionId ?? firstAddiction.id)
  const [startDate, setStartDate] = useState(
    toDateTimeInputValue(initialProfile ? new Date(initialProfile.startDate) : new Date()),
  )
  const [dailyCost, setDailyCost] = useState(initialProfile?.dailyCost ?? firstAddiction.defaultDailyCost)
  const [error, setError] = useState('')

  function handleAddictionChange(event) {
    const id = event.target.value
    setAddictionId(id)
    setDailyCost(getAddiction(id).defaultDailyCost)
  }

  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page

    const date = new Date(startDate)
    if (Number.isNaN(date.getTime())) {
      setError('Please choose a valid start date.')
      return
    }
    if (date > new Date()) {
      setError('Your start date cannot be in the future.')
      return
    }
    if (Number(dailyCost) < 0) {
      setError('Daily spending cannot be negative.')
      return
    }

    onSave({ addictionId, startDate: date.toISOString(), dailyCost: Number(dailyCost) })
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{initialProfile ? 'Edit your journey' : 'Start your journey'}</h2>

      <label htmlFor="addiction">What are you quitting?</label>
      <select id="addiction" value={addictionId} onChange={handleAddictionChange}>
        {addictions.map((addiction) => (
          <option key={addiction.id} value={addiction.id}>
            {addiction.label}
          </option>
        ))}
      </select>

      <label htmlFor="start-date">When did you stop?</label>
      <input
        id="start-date"
        type="datetime-local"
        value={startDate}
        max={toDateTimeInputValue(new Date())}
        onChange={(event) => setStartDate(event.target.value)}
      />

      <label htmlFor="daily-cost">How much did you spend per day? ({CURRENCY})</label>
      <input
        id="daily-cost"
        type="number"
        min="0"
        step="0.5"
        value={dailyCost}
        onChange={(event) => setDailyCost(event.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <div className="actions">
        {onCancel && (
          <button type="button" className="button secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="button">
          {initialProfile ? 'Save changes' : 'Start Day Zero'}
        </button>
      </div>
    </form>
  )
}

export default SetupForm
