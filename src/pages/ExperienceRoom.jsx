import { useState } from 'react'
import { scenes } from '../data/scenes.js'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage.js'

// Experience Room: practise saying "no" in pressure situations before they happen.
// Three screens: pick a scene → answer the pressure → leave with a pocket card.

function LevelDots({ level }) {
  return (
    <span className="level" aria-label={`Difficulty ${level} of 3`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= level ? 'level-dot on' : 'level-dot'} />
      ))}
    </span>
  )
}

// Screen 1: choose a scene.
function ScenePicker({ onPick, savedPlan, onOpenPlan }) {
  return (
    <>
      <h1>Experience Room</h1>
      <p className="subtitle">
        Practise the hard moment before it happens. No wrong answers, just ones that are easier
        or harder to hold.
      </p>

      <div className="scene-grid">
        {scenes.map((scene) => (
          <button
            key={scene.id}
            type="button"
            className="scene-card"
            style={{ '--mood-bg': scene.mood.bg, '--mood-ink': scene.mood.ink, '--mood-accent': scene.mood.accent }}
            onClick={() => onPick(scene)}
          >
            <span className="scene-title">{scene.title}</span>
            <span className="scene-teaser">{scene.teaser}</span>
            <LevelDots level={scene.level} />
          </button>
        ))}
      </div>

      {savedPlan && (
        <p className="plan-link">
          You have a plan saved.{' '}
          <button type="button" className="link-button" onClick={onOpenPlan}>
            Open my pocket card
          </button>
        </p>
      )}
    </>
  )
}

// Screen 2: the conversation, one pressure line at a time.
function SceneStage({ scene, onFinish, onLeave }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [chosen, setChosen] = useState(null) // the option picked for this step
  const [ownAnswer, setOwnAnswer] = useState('')
  const [answers, setAnswers] = useState([])

  const step = scene.steps[stepIndex]
  const isLastStep = stepIndex === scene.steps.length - 1

  function choose(option) {
    setChosen(option)
  }

  function chooseOwn(event) {
    event.preventDefault()
    if (!ownAnswer.trim()) return
    setChosen({
      text: ownAnswer.trim(),
      reflection: 'Your own words are the ones you will remember when it counts.',
    })
  }

  function next() {
    const allAnswers = [...answers, chosen.text]
    if (isLastStep) {
      onFinish(allAnswers)
      return
    }
    setAnswers(allAnswers)
    setStepIndex(stepIndex + 1)
    setChosen(null)
    setOwnAnswer('')
  }

  return (
    <div
      className="stage"
      style={{ '--mood-bg': scene.mood.bg, '--mood-ink': scene.mood.ink, '--mood-accent': scene.mood.accent }}
    >
      <div className="stage-top">
        <button type="button" className="link-button" onClick={onLeave}>
          ← All scenes
        </button>
        <span className="stage-progress">
          {scene.title} · {stepIndex + 1} of {scene.steps.length}
        </span>
      </div>

      <figure className="pressure">
        <figcaption>
          <strong>{step.speaker}</strong>, {step.action}:
        </figcaption>
        <blockquote>“{step.line}”</blockquote>
      </figure>

      {!chosen ? (
        <div className="answers">
          <p className="answers-label">How do you answer?</p>
          {step.options.map((option) => (
            <button key={option.text} type="button" className="answer" onClick={() => choose(option)}>
              “{option.text}”
            </button>
          ))}
          <form className="own-answer" onSubmit={chooseOwn}>
            <input
              type="text"
              placeholder="Or write your own…"
              value={ownAnswer}
              onChange={(event) => setOwnAnswer(event.target.value)}
              aria-label="Write your own answer"
            />
            <button type="submit" className="button secondary" disabled={!ownAnswer.trim()}>
              Say it
            </button>
          </form>
        </div>
      ) : (
        <div className="reflection">
          <p className="you-said">You said: “{chosen.text}”</p>
          <p className="reflection-text">{chosen.reflection}</p>
          <button type="button" className="button" onClick={next}>
            {isLastStep ? 'Make my pocket card' : 'Continue'}
          </button>
        </div>
      )}
    </div>
  )
}

// Screen 3: the pocket card, saved on this device only.
function PocketCard({ initialPlan, onDone }) {
  const [plan, setPlan] = useState(initialPlan)
  const [saved, setSaved] = useState(false)

  function update(field, value) {
    setPlan({ ...plan, [field]: value })
    setSaved(false)
  }

  function handleSave(event) {
    event.preventDefault()
    saveData(STORAGE_KEYS.plan, plan)
    setSaved(true)
  }

  return (
    <>
      <h1>Your pocket card</h1>
      <p className="subtitle">Keep it simple. You can open it any time tonight.</p>

      <form className="pocket-card" onSubmit={handleSave}>
        <label htmlFor="plan-line">My line</label>
        <input id="plan-line" value={plan.line} onChange={(e) => update('line', e.target.value)} />

        <label htmlFor="plan-hard">If it gets hard, I will…</label>
        <input
          id="plan-hard"
          placeholder="e.g. step outside and text Sam"
          value={plan.ifHard}
          onChange={(e) => update('ifHard', e.target.value)}
        />

        <label htmlFor="plan-leave">I'll leave by</label>
        <input
          id="plan-leave"
          type="time"
          value={plan.leaveBy}
          onChange={(e) => update('leaveBy', e.target.value)}
        />

        <div className="actions">
          <button type="button" className="button secondary" onClick={onDone}>
            Back to scenes
          </button>
          <button type="submit" className="button">
            {saved ? 'Saved ✓' : 'Save my card'}
          </button>
        </div>
      </form>
    </>
  )
}

const EMPTY_PLAN = { line: '', ifHard: '', leaveBy: '' }

function ExperienceRoom() {
  const [screen, setScreen] = useState('pick') // 'pick' | 'stage' | 'card'
  const [scene, setScene] = useState(null)
  const [savedPlan, setSavedPlan] = useState(() => loadData(STORAGE_KEYS.plan, null))
  const [draftPlan, setDraftPlan] = useState(EMPTY_PLAN)

  function pick(chosenScene) {
    setScene(chosenScene)
    setScreen('stage')
  }

  function finish(answers) {
    // Start the card from their first answer: that's their opening line.
    setDraftPlan({ ...(savedPlan ?? EMPTY_PLAN), line: answers[0] })
    setScreen('card')
  }

  function openPlan() {
    setDraftPlan(savedPlan)
    setScreen('card')
  }

  function backToScenes() {
    setSavedPlan(loadData(STORAGE_KEYS.plan, null))
    setScreen('pick')
  }

  return (
    <section className="page experience">
      {screen === 'pick' && <ScenePicker onPick={pick} savedPlan={savedPlan} onOpenPlan={openPlan} />}
      {screen === 'stage' && <SceneStage scene={scene} onFinish={finish} onLeave={backToScenes} />}
      {screen === 'card' && <PocketCard initialPlan={draftPlan} onDone={backToScenes} />}
    </section>
  )
}

export default ExperienceRoom
