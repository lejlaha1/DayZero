import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PLACES, FEELINGS, MAX_FEELINGS, rankActivities } from '../data/copingActivities.js'
import { talkLine } from '../data/helplines.js'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage.js'

// Craving Help: three quick questions → a short session, one step at a time
// → a check-in at the end. Each finished check-in is saved (see utils/storage.js).

const telLink = (phone) => `tel:${phone.replace(/\s/g, '')}`
const STEPS_PER_SESSION = 3

function ChoiceGroup({ label, options, value, onChange }) {
  return (
    <fieldset className="craving-question">
      <legend>{label}</legend>
      <div className="choice-row">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="choice"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

// Like ChoiceGroup, but up to `max` can be picked. Clicking a picked one unpicks it.
// "Not sure" stands alone: picking it clears the others, and the other way round.
function MultiChoiceGroup({ label, options, values, max, onChange }) {
  const full = values.length >= max

  function toggle(id) {
    if (values.includes(id)) return onChange(values.filter((value) => value !== id))
    if (id === 'unsure') return onChange(['unsure'])
    const others = values.filter((value) => value !== 'unsure')
    if (others.length < max) onChange([...others, id])
  }

  return (
    <fieldset className="craving-question">
      <legend>
        {label} <span className="choice-hint">Pick up to {max}</span>
      </legend>
      <div className="choice-row">
        {options.map((option) => {
          const picked = values.includes(option.id)
          // When full, the rest are switched off, except "Not sure" (it replaces them).
          const blocked = full && !picked && option.id !== 'unsure'
          return (
            <button
              key={option.id}
              type="button"
              className="choice"
              aria-pressed={picked}
              disabled={blocked}
              onClick={() => toggle(option.id)}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

function IntensitySlider({ id, label, value, onChange }) {
  return (
    <div className="craving-question">
      <div className="intensity-head">
        <label htmlFor={id}>{label}</label>
        <span className="intensity-value">{value}/10</span>
      </div>
      <input
        id={id}
        className="intensity"
        type="range"
        min="1"
        max="10"
        value={value}
        style={{ '--fill': `${((value - 1) / 9) * 100}%` }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <div className="intensity-ends">
        <span>Mild</span>
        <span>Overwhelming</span>
      </div>
    </div>
  )
}

// Minutes since the session started, to show that time is passing.
function useMinutesSince(start) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 15000)
    return () => clearInterval(timer)
  }, [])
  return Math.floor((now - start) / 60000)
}

function intro(place, feelings, intensity) {
  if (intensity >= 9) return 'This one is strong. Start with the first step, then the next. You only have to get through the next few minutes.'
  if (place === 'work' || place === 'public') return 'These are quiet things you can do without anyone noticing.'
  if (place === 'friends') return 'You can do these without making a scene, and you don’t owe anyone an explanation.'
  if (place === 'bed') return 'Nights can feel long. Start small: you don’t even have to get up for the first one.'
  if (feelings.includes('lonely')) return 'Feeling alone makes cravings louder. Some of these are about being in touch with someone.'
  if (feelings.includes('ashamed')) return 'Shame makes cravings louder, and it isn’t the truth about you. Go gently with yourself while you try these.'
  if (feelings.includes('celebrating')) return 'Good moments can bring cravings too. You can keep the good feeling without the part that costs you tomorrow.'
  return 'Try these one at a time. Skip anything that doesn’t feel right.'
}

// Screen 1: three questions.
function Questions({ answers, setAnswers, onStart }) {
  const { place, feelings, intensity } = answers
  return (
    <>
      <h1>Let’s get through this moment.</h1>
      <p className="subtitle">Three quick questions, then something that fits where you are right now.</p>

      <form
        className="card craving-card"
        onSubmit={(event) => {
          event.preventDefault()
          onStart()
        }}
      >
        <ChoiceGroup
          label="Where are you right now?"
          options={PLACES}
          value={place}
          onChange={(id) => setAnswers({ ...answers, place: id })}
        />
        <MultiChoiceGroup
          label="What are you feeling?"
          options={FEELINGS}
          values={feelings}
          max={MAX_FEELINGS}
          onChange={(ids) => setAnswers({ ...answers, feelings: ids })}
        />
        <IntensitySlider
          id="intensity-before"
          label="How strong is the craving?"
          value={intensity}
          onChange={(value) => setAnswers({ ...answers, intensity: value })}
        />
        <button type="submit" className="button craving-submit">
          Find something that helps
        </button>
      </form>

      <p className="not-ready">
        Rather talk to someone? <a href={telLink(talkLine.phone)}>Call {talkLine.name}, {talkLine.phone}</a>, free and anonymous.
      </p>
    </>
  )
}

// Screen 2: the session, one step at a time.
function Session({ answers, round, startedAt, onFinish, onRestart }) {
  const { place, feelings, intensity } = answers
  const ranked = rankActivities(place, feelings, intensity)
  // Each new round starts further down the list, so it isn't the same three again.
  const [steps, setSteps] = useState(() => {
    const offset = (round * STEPS_PER_SESSION) % ranked.length
    return [...ranked.slice(offset), ...ranked.slice(0, offset)].slice(0, STEPS_PER_SESSION)
  })
  const [index, setIndex] = useState(0)
  const minutes = useMinutesSince(startedAt)

  const step = steps[index]
  const spare = ranked.filter((activity) => !steps.includes(activity))
  const isLast = index === steps.length - 1

  function swap() {
    if (spare.length === 0) return
    const next = [...steps]
    next[index] = spare[0]
    setSteps(next)
  }

  return (
    <>
      <h1>One thing at a time.</h1>
      <p className="subtitle">{intro(place, feelings, intensity)}</p>

      {intensity >= 9 && (
        <p className="strong-note">
          If it feels like too much, you can call <a href={telLink(talkLine.phone)}>{talkLine.name} on {talkLine.phone}</a> right now.
        </p>
      )}

      <div className="card session-card">
        <div className="session-top">
          <span>
            Step {index + 1} of {steps.length}
          </span>
          <span>{minutes < 1 ? 'Just started' : `${minutes} min so far`}</span>
        </div>

        <ol className="session-dots" aria-hidden="true">
          {steps.map((s, i) => (
            <li key={s.id} className={i <= index ? 'on' : ''} />
          ))}
        </ol>

        <h2 className="session-title">{step.title}</h2>
        <p className="session-body">{step.body}</p>

        {step.call && (
          <a className="button session-call" href={telLink(talkLine.phone)}>
            Call {talkLine.phone}
          </a>
        )}
        {step.link && (!step.link.places || step.link.places.includes(place)) && (
          <p className="session-link">
            <Link to={step.link.to}>{step.link.label} →</Link>
          </p>
        )}

        <div className="session-actions">
          {spare.length > 0 && (
            <button type="button" className="button secondary" onClick={swap}>
              Try something else
            </button>
          )}
          <button type="button" className="button" onClick={() => (isLast ? onFinish() : setIndex(index + 1))}>
            {isLast ? 'Done' : 'Done, next'}
          </button>
        </div>
      </div>

      <p className="not-ready">
        <button type="button" className="link-button" onClick={onRestart}>
          Change my answers
        </button>
      </p>
    </>
  )
}

// Screen 3: how is it now?
function CheckIn({ before, startedAt, onAgain, onRestart }) {
  const [after, setAfter] = useState(before)
  const [saved, setSaved] = useState(false)
  // Measured once, when this screen opens.
  const [minutes] = useState(() => Math.max(1, Math.round((Date.now() - startedAt) / 60000)))

  function save() {
    const log = loadData(STORAGE_KEYS.cravingLog, [])
    saveData(STORAGE_KEYS.cravingLog, [...log, { date: new Date().toISOString(), before, after, minutes }])
    setSaved(true)
  }

  const timesThrough = loadData(STORAGE_KEYS.cravingLog, []).length

  if (saved) {
    const lower = after < before
    return (
      <>
        <h1>{lower ? 'It came down.' : 'You’re still here.'}</h1>
        <p className="subtitle">
          {lower
            ? `From ${before} to ${after} in about ${minutes} minutes. That’s what cravings do when you give them time.`
            : 'It hasn’t eased yet, and that’s okay. Some cravings take longer. You don’t have to sit with it alone.'}
        </p>

        {!lower && (
          <div className="talk-now">
            <div>
              <p className="talk-now-label">Talk to someone</p>
              <p className="talk-now-name">{talkLine.name} · free · anonymous</p>
            </div>
            <a className="button talk-now-button" href={telLink(talkLine.phone)}>
              Call {talkLine.phone}
            </a>
          </div>
        )}

        <div className="actions craving-after">
          <button type="button" className="button secondary" onClick={onRestart}>
            Start again
          </button>
          <button type="button" className="button" onClick={() => onAgain(after)}>
            {lower ? 'One more round' : 'Try a few more things'}
          </button>
        </div>

        {timesThrough > 1 && (
          <p className="checked-note">You’ve checked in here {timesThrough} times. Only you can see this.</p>
        )}
      </>
    )
  }

  return (
    <>
      <h1>How is it now?</h1>
      <p className="subtitle">You started at {before}/10. No right answer, just notice where it is.</p>

      <div className="card craving-card">
        <IntensitySlider id="intensity-after" label="How strong is it now?" value={after} onChange={setAfter} />
        <button type="button" className="button craving-submit" onClick={save}>
          Check in
        </button>
      </div>
    </>
  )
}

function Cravings() {
  const [screen, setScreen] = useState('ask') // 'ask' | 'session' | 'check'
  const [answers, setAnswers] = useState({ place: 'home', feelings: ['stressed'], intensity: 6 })
  const [startedAt, setStartedAt] = useState(null)
  const [round, setRound] = useState(0) // new key = a fresh set of steps

  function start() {
    setStartedAt(Date.now())
    setRound(0)
    setScreen('session')
  }

  // Another round, starting from how strong it is now.
  function again(intensityNow) {
    setAnswers({ ...answers, intensity: intensityNow })
    setStartedAt(Date.now())
    setRound(round + 1)
    setScreen('session')
  }

  return (
    <section className="page page--centered cravings">
      {screen === 'ask' && <Questions answers={answers} setAnswers={setAnswers} onStart={start} />}
      {screen === 'session' && (
        <Session
          key={round}
          round={round}
          answers={answers}
          startedAt={startedAt}
          onFinish={() => setScreen('check')}
          onRestart={() => setScreen('ask')}
        />
      )}
      {screen === 'check' && (
        <CheckIn before={answers.intensity} startedAt={startedAt} onAgain={again} onRestart={() => setScreen('ask')} />
      )}
    </section>
  )
}

export default Cravings
