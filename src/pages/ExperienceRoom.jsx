import { useState } from 'react'
import { scenes } from '../data/scenes.js'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage.js'
import { useLanguage } from '../i18n/useLanguage.js'

// Experience Room: practise saying "no" in pressure situations before they happen.
// Three screens: pick a scene → answer the pressure → leave with a pocket card.

function LevelDots({ level }) {
  const { t } = useLanguage()
  return (
    <span className="level" aria-label={t(`Difficulty ${level} of 3`, `Težina ${level} od 3`)}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= level ? 'level-dot on' : 'level-dot'} />
      ))}
    </span>
  )
}

// Screen 1: choose a scene.
function ScenePicker({ onPick, savedPlan, onOpenPlan }) {
  const { t } = useLanguage()
  return (
    <>
      <h1>{t('Experience Room', 'Soba za vježbu')}</h1>
      <p className="subtitle">
        {t(
          'Practise the hard moment before it happens. No wrong answers, just ones that are easier or harder to hold.',
          'Uvježbaj težak trenutak prije nego što se desi. Nema pogrešnih odgovora, samo onih kojih se lahše ili teže držati.',
        )}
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
            <span className="scene-title">{t(scene.title)}</span>
            <span className="scene-teaser">{t(scene.teaser)}</span>
            <LevelDots level={scene.level} />
          </button>
        ))}
      </div>

      {savedPlan && (
        <p className="plan-link">
          {t('You have a plan saved.', 'Imaš sačuvan plan.')}{' '}
          <button type="button" className="link-button" onClick={onOpenPlan}>
            {t('Open my pocket card', 'Otvori moj podsjetnik')}
          </button>
        </p>
      )}
    </>
  )
}

// Screen 2: the conversation, one pressure line at a time.
function SceneStage({ scene, onFinish, onLeave }) {
  const { t } = useLanguage()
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
      reflection: t(
        'Your own words are the ones you will remember when it counts.',
        'Najlahše ćeš se sjetiti svojih riječi kad bude najvažnije.',
      ),
    })
  }

  function next() {
    // Kept as text in the language they read it in (it goes on the pocket card).
    const allAnswers = [...answers, t(chosen.text)]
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
          ← {t('All scenes', 'Sve situacije')}
        </button>
        <span className="stage-progress">
          {t(scene.title)} · {stepIndex + 1} {t('of', 'od')} {scene.steps.length}
        </span>
      </div>

      <figure className="pressure">
        <figcaption>
          <strong>{t(step.speaker)}</strong>, {t(step.action)}:
        </figcaption>
        <blockquote>“{t(step.line)}”</blockquote>
      </figure>

      {!chosen ? (
        <div className="answers">
          <p className="answers-label">{t('How do you answer?', 'Šta ćeš reći?')}</p>
          {step.options.map((option) => (
            <button key={t(option.text)} type="button" className="answer" onClick={() => choose(option)}>
              “{t(option.text)}”
            </button>
          ))}
          <form className="own-answer" onSubmit={chooseOwn}>
            <input
              type="text"
              placeholder={t('Or write your own…', 'Ili napiši svoj odgovor…')}
              value={ownAnswer}
              onChange={(event) => setOwnAnswer(event.target.value)}
              aria-label={t('Write your own answer', 'Napiši svoj odgovor')}
            />
            <button type="submit" className="button secondary" disabled={!ownAnswer.trim()}>
              {t('Say it', 'Reci')}
            </button>
          </form>
        </div>
      ) : (
        <div className="reflection">
          <p className="you-said">
            {t('You said:', 'Tvoj odgovor:')} “{t(chosen.text)}”
          </p>
          <p className="reflection-text">{t(chosen.reflection)}</p>
          <button type="button" className="button" onClick={next}>
            {isLastStep ? t('Make my pocket card', 'Napravi podsjetnik') : t('Continue', 'Nastavi')}
          </button>
        </div>
      )}
    </div>
  )
}

// Screen 3: the pocket card, saved on this device only.
function PocketCard({ initialPlan, onDone }) {
  const { t } = useLanguage()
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
      <h1>{t('Your pocket card', 'Tvoj podsjetnik')}</h1>
      <p className="subtitle">
        {t('Keep it simple. You can open it any time tonight.', 'Neka bude kratko. Možeš ga otvoriti kad god zatreba večeras.')}
      </p>

      <form className="pocket-card" onSubmit={handleSave}>
        <label htmlFor="plan-line">{t('My line', 'Moja rečenica')}</label>
        <input id="plan-line" value={plan.line} onChange={(e) => update('line', e.target.value)} />

        <label htmlFor="plan-hard">{t('If it gets hard, I will…', 'Ako postane teško, ja ću…')}</label>
        <input
          id="plan-hard"
          placeholder={t('e.g. step outside and text Sam', 'npr. izaći vani i poslati poruku Ani')}
          value={plan.ifHard}
          onChange={(e) => update('ifHard', e.target.value)}
        />

        <label htmlFor="plan-leave">{t('I’ll leave by', 'Odlazim najkasnije u')}</label>
        <input
          id="plan-leave"
          type="time"
          value={plan.leaveBy}
          onChange={(e) => update('leaveBy', e.target.value)}
        />

        <div className="actions">
          <button type="button" className="button secondary" onClick={onDone}>
            {t('Back to scenes', 'Nazad na situacije')}
          </button>
          <button type="submit" className="button">
            {saved ? t('Saved ✓', 'Sačuvano ✓') : t('Save my card', 'Sačuvaj podsjetnik')}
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
    <section className={`page experience ${screen === 'stage' ? '' : 'page--centered'}`}>
      {screen === 'pick' && <ScenePicker onPick={pick} savedPlan={savedPlan} onOpenPlan={openPlan} />}
      {screen === 'stage' && <SceneStage scene={scene} onFinish={finish} onLeave={backToScenes} />}
      {screen === 'card' && <PocketCard initialPlan={draftPlan} onDone={backToScenes} />}
    </section>
  )
}

export default ExperienceRoom
