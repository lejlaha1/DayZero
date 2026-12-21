import { milestones } from '../data/milestones.js'
import { useLanguage, count } from '../i18n/useLanguage.js'

// Shows all milestone badges; the ones already reached are highlighted.
function Milestones({ daysClean }) {
  const { t, lang } = useLanguage()
  const nextMilestone = milestones.find((milestone) => milestone.days > daysClean)

  return (
    <div className="card">
      <h2>{t('Milestones', 'Prekretnice')}</h2>

      {nextMilestone ? (
        <p className="subtitle">
          {t(
            <>
              {count(nextMilestone.days - daysClean, ['day', 'days'], [], 'en')} until <strong>{t(nextMilestone.title)}</strong>
            </>,
            <>
              Još {count(nextMilestone.days - daysClean, [], ['dan', 'dana', 'dana'], 'bs')} do: <strong>{t(nextMilestone.title)}</strong>
            </>,
          )}
        </p>
      ) : (
        <p className="subtitle">{t('You reached every milestone. Amazing work!', 'Sve prekretnice su dostignute. Sjajan posao!')}</p>
      )}

      <ul className="milestones">
        {milestones.map((milestone) => {
          const reached = daysClean >= milestone.days
          return (
            <li key={milestone.days} className={reached ? 'milestone reached' : 'milestone'}>
              <span className="milestone-icon">{reached ? '★' : '☆'}</span>
              {t(milestone.title)}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Milestones
