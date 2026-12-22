import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/useLanguage.js'
import { emergencyLine } from '../data/helplines.js'
import { REPORT_REASONS, LIMITS } from '../utils/community.js'

// Opens under a post or reply when someone taps "Report": why it should be looked at,
// plus an optional note. Reports go to whoever runs DayZero, never to the writer.
function ReportPanel({ onSend, onCancel }) {
  const { t } = useLanguage()
  const [reason, setReason] = useState(null)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const id = useId() // several reports can be open at once

  async function handleSubmit(event) {
    event.preventDefault()
    if (!reason) return
    setBusy(true)
    setFailed(false)
    try {
      await onSend(reason, note.trim())
    } catch {
      setFailed(true)
      setBusy(false)
    }
  }

  return (
    <form className="report-panel" onSubmit={handleSubmit}>
      <fieldset>
        <legend>{t('Why are you reporting this?', 'Zašto ovo prijavljuješ?')}</legend>
        {REPORT_REASONS.map((option) => (
          <label key={option.id} className="report-reason">
            <input
              type="radio"
              name={`${id}-reason`}
              value={option.id}
              checked={reason === option.id}
              onChange={() => setReason(option.id)}
            />
            <span>
              <strong>{t(option.label)}</strong>
              <small>{t(option.hint)}</small>
            </span>
          </label>
        ))}
      </fieldset>

      {reason === 'danger' && (
        <p className="report-urgent" role="note">
          {t(
            <>
              If someone is in danger right now, don’t wait for us: call{' '}
              <a href={`tel:${emergencyLine.phone}`}>{emergencyLine.phone}</a>. If it’s you,{' '}
              <Link to="/support">find someone to talk to</Link>.
            </>,
            <>
              Ako je neko u opasnosti upravo sada, ne čekaj nas: nazovi{' '}
              <a href={`tel:${emergencyLine.phone}`}>{emergencyLine.phone}</a>. Ako se radi o tebi,{' '}
              <Link to="/support">pronađi nekoga za razgovor</Link>.
            </>,
          )}
        </p>
      )}

      <label htmlFor={`${id}-note`} className="report-note-label">
        {t('Anything else we should know? (optional)', 'Još nešto što trebamo znati? (nije obavezno)')}
      </label>
      <textarea
        id={`${id}-note`}
        rows={2}
        maxLength={LIMITS.reportNote}
        value={note}
        onChange={(event) => setNote(event.target.value)}
      />

      <p className="report-private">
        {t(
          'The writer isn’t told who reported it. It will be hidden for you straight away.',
          'Autor ne saznaje ko je prijavio. Objava će ti odmah biti sakrivena.',
        )}
      </p>
      {failed && (
        <p className="error" role="alert">
          {t('Couldn’t send. Try again.', 'Slanje nije uspjelo. Pokušaj ponovo.')}
        </p>
      )}
      <div className="report-actions">
        <button type="button" className="button secondary" onClick={onCancel} disabled={busy}>
          {t('Cancel', 'Odustani')}
        </button>
        <button type="submit" className="button" disabled={busy || !reason}>
          {busy ? t('Sending…', 'Šaljem…') : t('Send report', 'Pošalji prijavu')}
        </button>
      </div>
    </form>
  )
}

export default ReportPanel
