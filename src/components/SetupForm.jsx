import { useState } from 'react'
import { addictions, getAddiction, CURRENCY } from '../data/addictions.js'
import { toDateTimeInputValue } from '../utils/time.js'
import { useLanguage } from '../i18n/useLanguage.js'

// Form where the user chooses their addiction, start date and daily spending.
// Used both for first-time setup and for editing (then initialProfile is filled in).
function SetupForm({ initialProfile, onSave, onCancel }) {
  const { t } = useLanguage()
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
      setError(t('Please choose a valid start date.', 'Odaberi ispravan datum početka.'))
      return
    }
    if (date > new Date()) {
      setError(t('Your start date cannot be in the future.', 'Datum početka ne može biti u budućnosti.'))
      return
    }
    if (Number(dailyCost) < 0) {
      setError(t('Daily spending cannot be negative.', 'Iznos ne može biti manji od nule.'))
      return
    }

    onSave({ addictionId, startDate: date.toISOString(), dailyCost: Number(dailyCost) })
  }

  return (
    <div className="card setup">
      <aside className="setup-aside">
        <h2>{t('What DayZero counts for you', 'Šta DayZero broji za tebe')}</h2>
        <ul>
          <li>
            <strong>{t('Every day', 'Svaki dan')}</strong>
            <span>{t('A live count of your time free, down to the minute.', 'Brojač koji ide uživo, do minute.')}</span>
          </li>
          <li>
            <strong>{t('Money kept', 'Ušteđen novac')}</strong>
            <span>{t('What you would have spent, added up day by day.', 'Novac koji bi inače otišao na to, sabran dan po dan.')}</span>
          </li>
          <li>
            <strong>{t('Milestones', 'Mali ciljevi')}</strong>
            <span>{t('Small markers along the way, from day one onward.', 'Mali koraci na putu, od prvog dana pa nadalje.')}</span>
          </li>
        </ul>
        <p className="setup-private">
          {t('Only you can see this, unless you choose to share it.', 'Ovo vidiš samo ti, osim ako odlučiš da to podijeliš.')}
        </p>
      </aside>

      <form className="form setup-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="addiction">{t('What are you quitting?', 'Šta ostavljaš?')}</label>
          <select id="addiction" value={addictionId} onChange={handleAddictionChange}>
            {addictions.map((addiction) => (
              <option key={addiction.id} value={addiction.id}>
                {t(addiction.label)}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="start-date">{t('When did you stop?', 'Od kada si bez toga?')}</label>
          <input
            id="start-date"
            type="datetime-local"
            value={startDate}
            max={toDateTimeInputValue(new Date())}
            onChange={(event) => setStartDate(event.target.value)}
          />
          <p className="field-hint">{t('A guess is fine. You can change it later.', 'Ne mora biti tačno. Možeš kasnije promijeniti.')}</p>
        </div>

        <div className="field">
          <label htmlFor="daily-cost">{t('How much did you spend per day?', 'Koliko je novca dnevno otprilike odlazilo na to?')}</label>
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
          <p className="field-hint">{t("Used to show how much money you've saved.", 'Na osnovu toga računamo ušteđeni novac.')}</p>
        </div>

        {error && <p className="error">{error}</p>}

        <div className="form-actions">
          <button type="submit" className="button">
            {initialProfile ? t('Save changes', 'Sačuvaj promjene') : t('Start Day Zero', 'Započni Dan nula')}
          </button>
          {onCancel && (
            <button type="button" className="button secondary" onClick={onCancel}>
              {t('Cancel', 'Odustani')}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default SetupForm
