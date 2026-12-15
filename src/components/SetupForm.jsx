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
    <div className="card setup">
      <aside className="setup-aside">
        <h2>What DayZero counts for you</h2>
        <ul>
          <li>
            <strong>Every day</strong>
            <span>A live count of your time free, down to the minute.</span>
          </li>
          <li>
            <strong>Money kept</strong>
            <span>What you would have spent, added up day by day.</span>
          </li>
          <li>
            <strong>Milestones</strong>
            <span>Small markers along the way, from day one onward.</span>
          </li>
        </ul>
        <p className="setup-private">Only you can see this, unless you choose to share it.</p>
      </aside>

      <form className="form setup-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="addiction">What are you quitting?</label>
          <select id="addiction" value={addictionId} onChange={handleAddictionChange}>
            {addictions.map((addiction) => (
              <option key={addiction.id} value={addiction.id}>
                {addiction.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="start-date">When did you stop?</label>
          <input
            id="start-date"
            type="datetime-local"
            value={startDate}
            max={toDateTimeInputValue(new Date())}
            onChange={(event) => setStartDate(event.target.value)}
          />
          <p className="field-hint">A guess is fine. You can change it later.</p>
        </div>

        <div className="field">
          <label htmlFor="daily-cost">How much did you spend per day?</label>
          <div className="input-with-unit">
            <input
              id="daily-cost"
              type="number"
              min="0"
              step="0.5"
              value={dailyCost}
              onChange={(event) => setDailyCost(event.target.value)}
            />
            <span>{CURRENCY}</span>
          </div>
          <p className="field-hint">Used to show how much money you've saved.</p>
        </div>

        {error && <p className="error">{error}</p>}

        <div className="form-actions">
          <button type="submit" className="button">
            {initialProfile ? 'Save changes' : 'Start Day Zero'}
          </button>
          {onCancel && (
            <button type="button" className="button secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default SetupForm
