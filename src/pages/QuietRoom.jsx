import { useState, useEffect, useRef } from 'react'
import QuietCanvas from '../components/QuietCanvas.jsx'
import { usePresence } from '../utils/usePresence.js'
import { playAmbient, stopAmbient } from '../utils/ambientSound.js'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage.js'
import { QUIET_MOODS, sideOf } from '../data/quietMoods.js'

// The sun and moon symbols for switching between summer and night scenes.
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <line
          key={angle}
          x1="12"
          y1="2.5"
          x2="12"
          y2="5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          transform={`rotate(${angle} 12 12)`}
        />
      ))}
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor" />
    </svg>
  )
}

// Breathing patterns. Each phase is [what to do, seconds].
// "Free" means no guide: you hold the light yourself.
const PATTERNS = [
  { id: 'free', label: 'Free', hint: 'hold the light yourself' },
  { id: 'calm', label: 'Calm', hint: 'in 4 · out 6', phases: [['in', 4], ['out', 6]] },
  { id: 'box', label: 'Box', hint: 'in 4 · hold 4 · out 4 · hold 4', phases: [['in', 4], ['hold', 4], ['out', 4], ['hold', 4]] },
  { id: 'sleep', label: '4-7-8', hint: 'in 4 · hold 7 · out 8, for falling asleep', phases: [['in', 4], ['hold', 7], ['out', 8]] },
]

const PHASE_WORDS = { in: 'breathe in', hold: 'hold', out: 'breathe out' }

// A visit within 30 minutes of the last one counts as the same visit
// (so refreshing the page doesn't add a new light).
const SAME_VISIT_MS = 30 * 60 * 1000

// How long the visitor has been here, said gently.
function describeStay(minutes) {
  if (minutes < 1) return 'Stay as long as you need.'
  if (minutes === 1) return "You've been here for a minute."
  return `You've been here for ${minutes} minutes.`
}

// The Quiet Room: nothing to read, nothing to fill in, nobody to talk to.
// A calm living space you can touch, breathe with, and come back to.
function QuietRoom() {
  const othersCount = usePresence()
  // ('day' was the name of the beach scene for a short while.)
  const [mood, setMood] = useState(() => {
    const saved = loadData(STORAGE_KEYS.quietMood, 'night')
    return saved === 'day' ? 'beach' : saved
  })
  const side = sideOf(mood)
  // The last scene picked on each side, so switching back returns to it.
  const lastOnSide = useRef({ sun: side === 'sun' ? mood : 'beach', moon: side === 'moon' ? mood : 'night' })
  const [soundOn, setSoundOn] = useState(false)
  const [breath, setBreath] = useState('auto') // 'auto' | 'in' | 'out'
  const [hasBreathed, setHasBreathed] = useState(false)
  const [enteredAt] = useState(() => Date.now())
  const [minutes, setMinutes] = useState(0)
  const exhaleTimer = useRef(null)

  // Guided breathing: which pattern, which phase we're in, and seconds left in it.
  const [patternId, setPatternId] = useState('free')
  const [guide, setGuide] = useState({ step: 0, left: 0, breaths: 0 })
  const pattern = PATTERNS.find((p) => p.id === patternId)
  const guided = Boolean(pattern.phases)

  // Count down every second; when a phase ends, move to the next one.
  useEffect(() => {
    if (!pattern.phases) return
    const timerId = setInterval(() => {
      setGuide((current) => {
        if (current.left > 1) return { ...current, left: current.left - 1 }
        const nextStep = (current.step + 1) % pattern.phases.length
        return {
          step: nextStep,
          left: pattern.phases[nextStep][1],
          breaths: nextStep === 0 ? current.breaths + 1 : current.breaths,
        }
      })
    }, 1000)
    return () => clearInterval(timerId)
  }, [pattern])

  // Lights from earlier visits (this visit is not shown as a light yet).
  const [pastVisits] = useState(() => {
    const visits = loadData(STORAGE_KEYS.quietVisits, [])
    const last = visits[visits.length - 1]
    return last && enteredAt - last < SAME_VISIT_MS ? visits.slice(0, -1) : visits
  })

  // Remember this visit, so next time it becomes a light in the room.
  useEffect(() => {
    const visits = loadData(STORAGE_KEYS.quietVisits, [])
    const last = visits[visits.length - 1]
    if (!last || enteredAt - last >= SAME_VISIT_MS) {
      saveData(STORAGE_KEYS.quietVisits, [...visits, enteredAt].slice(-200))
    }
  }, [enteredAt])

  useEffect(() => {
    const timerId = setInterval(() => {
      setMinutes(Math.floor((Date.now() - enteredAt) / 60000))
    }, 15000)
    return () => clearInterval(timerId)
  }, [enteredAt])

  // Stop the sound when leaving the page, and clean up the breathing timer.
  useEffect(() => {
    return () => {
      stopAmbient()
      clearTimeout(exhaleTimer.current)
    }
  }, [])

  function chooseMood(id) {
    lastOnSide.current[sideOf(id)] = id
    setMood(id)
    saveData(STORAGE_KEYS.quietMood, id)
    if (soundOn) playAmbient(id)
  }

  function chooseSide(next) {
    if (next !== side) chooseMood(lastOnSide.current[next])
  }

  function toggleSound() {
    if (soundOn) stopAmbient()
    else playAmbient(mood)
    setSoundOn(!soundOn)
  }

  function choosePattern(id) {
    const chosen = PATTERNS.find((p) => p.id === id)
    clearTimeout(exhaleTimer.current)
    setBreath('auto')
    setPatternId(id)
    setGuide({ step: 0, left: chosen.phases ? chosen.phases[0][1] : 0, breaths: 0 })
  }

  // Hold = breathe in. Let go = breathe out. Then it goes back to breathing by itself.
  // (Only in "Free" mode: when a pattern is guiding, the light leads.)
  function breatheIn() {
    if (guided) return
    clearTimeout(exhaleTimer.current)
    setBreath('in')
    setHasBreathed(true)
  }

  function breatheOut() {
    if (breath !== 'in') return
    setBreath('out')
    exhaleTimer.current = setTimeout(() => setBreath('auto'), 6000)
  }

  function handleKeyDown(event) {
    if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
      event.preventDefault()
      breatheIn()
    }
  }

  function handleKeyUp(event) {
    if (event.key === ' ' || event.key === 'Enter') breatheOut()
  }

  const lights = pastVisits.length

  // Which state the light is in. A "hold" keeps the size of the phase before it.
  let lightState = breath
  let phaseSeconds = 0
  let phase = null
  if (guided) {
    const [action, seconds] = pattern.phases[guide.step]
    phase = action
    phaseSeconds = seconds
    if (action === 'hold') {
      const before = pattern.phases[(guide.step - 1 + pattern.phases.length) % pattern.phases.length][0]
      lightState = before === 'in' ? 'hold-full' : 'hold-empty'
    } else {
      lightState = action
    }
  }

  return (
    <section className={side === 'sun' ? 'quiet-room is-day' : 'quiet-room'} aria-label="The Quiet Room">
      {/* Sun scenes: the photos sit behind the canvas and fade into each other.
          Only loaded once someone picks the sun side. */}
      {side === 'sun' && (
        <div className="quiet-photos" aria-hidden="true">
          {QUIET_MOODS.sun.map((option) => (
            <div
              key={option.id}
              className={mood === option.id ? 'quiet-photo shown' : 'quiet-photo'}
              style={{ backgroundImage: `url(${option.photo})`, backgroundPosition: option.position }}
            />
          ))}
        </div>
      )}
      <QuietCanvas mood={mood} pastVisits={pastVisits} othersCount={othersCount} />

      <div className="quiet-layer">
        <div className="quiet-top">
          <div className="quiet-moods">
            <div className="quiet-sides" role="group" aria-label="Summer or night">
              <button
                type="button"
                className="quiet-side"
                aria-pressed={side === 'sun'}
                aria-label="Summer scenes"
                title="Summer"
                onClick={() => chooseSide('sun')}
              >
                <SunIcon />
              </button>
              <button
                type="button"
                className="quiet-side"
                aria-pressed={side === 'moon'}
                aria-label="Night scenes"
                title="Night"
                onClick={() => chooseSide('moon')}
              >
                <MoonIcon />
              </button>
            </div>
            <div className="quiet-mood-list" role="group" aria-label="Choose your quiet">
            {QUIET_MOODS[side].map((option) => (
              <button
                key={option.id}
                type="button"
                className={mood === option.id ? 'quiet-chip active' : 'quiet-chip'}
                aria-pressed={mood === option.id}
                onClick={() => chooseMood(option.id)}
              >
                {option.label}
              </button>
            ))}
            </div>
          </div>
          <button type="button" className="quiet-chip" aria-pressed={soundOn} onClick={toggleSound}>
            {soundOn ? 'Sound on' : 'Sound off'}
          </button>
        </div>

        <div className="quiet-space">
          <button
            type="button"
            className={`quiet-you ${lightState}${guided ? ' guided' : ''}`}
            style={{ '--phase': `${phaseSeconds}s` }}
            aria-label={guided ? `Guided breathing: ${pattern.label}` : 'Hold to breathe in, let go to breathe out'}
            onPointerDown={breatheIn}
            onPointerUp={breatheOut}
            onPointerLeave={breatheOut}
            onPointerCancel={breatheOut}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            onContextMenu={(event) => event.preventDefault()}
          >
            <span className="quiet-halo outer" />
            <span className="quiet-halo inner" />
            <span className="quiet-core" />
          </button>
          <span className="quiet-you-label">You</span>
          {guided ? (
            <span className="quiet-phase">
              <span aria-live="polite">{PHASE_WORDS[phase]}</span>
              <span className="quiet-count" aria-hidden="true">
                {guide.left}
              </span>
            </span>
          ) : (
            <span className={hasBreathed ? 'quiet-hint hidden' : 'quiet-hint'}>hold to breathe</span>
          )}
        </div>

        <div className="quiet-patterns">
          <div role="group" aria-label="Breathing pattern">
            {PATTERNS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={patternId === option.id ? 'quiet-chip active' : 'quiet-chip'}
                aria-pressed={patternId === option.id}
                onClick={() => choosePattern(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="quiet-pattern-hint">
            {pattern.hint}
            {guided && guide.breaths > 0 && ` · ${guide.breaths} ${guide.breaths === 1 ? 'breath' : 'breaths'}`}
          </p>
        </div>

        <div className="quiet-bottom">
          <h1>{othersCount ? 'Together, in silence.' : 'A quiet place.'}</h1>
          <p className="quiet-sub">You don't have to say anything.</p>
          <p className="quiet-footer" aria-live="polite">
            {othersCount
              ? `${othersCount} other ${othersCount === 1 ? 'person is' : 'people are'} here with you. `
              : `${describeStay(minutes)} `}
            {lights > 0 &&
              `The ${lights === 1 ? 'small warm light is a time' : `${lights} small warm lights are times`} you came here before.`}
          </p>
        </div>
      </div>
    </section>
  )
}

export default QuietRoom
