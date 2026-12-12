import { milestones } from '../data/milestones.js'

// Shows all milestone badges; the ones already reached are highlighted.
function Milestones({ daysClean }) {
  const nextMilestone = milestones.find((milestone) => milestone.days > daysClean)

  return (
    <div className="card">
      <h2>Milestones</h2>

      {nextMilestone ? (
        <p className="subtitle">
          {nextMilestone.days - daysClean} day(s) until <strong>{nextMilestone.title}</strong>
        </p>
      ) : (
        <p className="subtitle">You reached every milestone. Amazing work!</p>
      )}

      <ul className="milestones">
        {milestones.map((milestone) => {
          const reached = daysClean >= milestone.days
          return (
            <li key={milestone.days} className={reached ? 'milestone reached' : 'milestone'}>
              <span className="milestone-icon">{reached ? '★' : '☆'}</span>
              {milestone.title}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Milestones
