import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { PLACES, FEELINGS, MAX_FEELINGS, rankActivities } from '../data/copingActivities.js'
import { talkLine } from '../data/helplines.js'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage.js'
import { useLanguage, count } from '../i18n/useLanguage.js'

// Craving Help: three quick questions → a short session, one step at a time
// → a check-in at the end. Each finished check-in is saved (see utils/storage.js).

const telLink = (phone) => `tel:${phone.replace(/\s/g, '')}`
const STEPS_PER_SESSION = 3

function ChoiceGroup({ label, options, value, onChange }) {
  const { t } = useLanguage()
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
            {t(option.label)}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

// Like ChoiceGroup, but up to `max` can be picked. Clicking a picked one unpicks it.
// "Not sure" stands alone: picking it clears the others, and the other way round.
function MultiChoiceGroup({ label, options, values, max, onChange }) {
  const { t } = useLanguage()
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
        {label} <span className="choice-hint">{t(`Pick up to ${max}`, `Odaberi najviše ${max}`)}</span>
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
              {t(option.label)}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

// Glides freely while dragged (the number shown is always a whole 1–10),
// then eases onto the nearest whole number when let go.
function IntensitySlider({ id, label, value, onChange }) {
  const { t } = useLanguage()
  const [position, setPosition] = useState(value)
  const dragging = useRef(false)
  const easing = useRef(0)

  // Stop any easing that's still running when the page closes.
  useEffect(() => () => cancelAnimationFrame(easing.current), [])

  function moveTo(next) {
    setPosition(next)
    const rounded = Math.round(next)
    if (rounded !== value) onChange(rounded)
  }

  function settle() {
    dragging.current = false
    cancelAnimationFrame(easing.current)
    const from = position
    const to = Math.round(from)
    const started = performance.now()
    const step = (now) => {
      const progress = Math.min(1, (now - started) / 160)
      const eased = 1 - (1 - progress) ** 3
      setPosition(from + (to - from) * eased)
      if (progress < 1) easing.current = requestAnimationFrame(step)
    }
    easing.current = requestAnimationFrame(step)
  }

  // Arrow keys still move one whole step at a time.
  function handleKey(event) {
    const moves = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 3, PageDown: -3 }
    let next
    if (event.key in moves) next = value + moves[event.key]
    else if (event.key === 'Home') next = 1
    else if (event.key === 'End') next = 10
    else return
    event.preventDefault()
    cancelAnimationFrame(easing.current)
    next = Math.min(10, Math.max(1, next))
    setPosition(next)
    onChange(next)
  }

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
        step="any"
        value={position}
        aria-valuetext={`${value}/10`}
        style={{ '--fill': `${((position - 1) / 9) * 100}%` }}
        onPointerDown={() => {
          dragging.current = true
          cancelAnimationFrame(easing.current)
        }}
        onChange={(event) => moveTo(Number(event.target.value))}
        onPointerUp={settle}
        onPointerCancel={settle}
        onKeyDown={handleKey}
        onBlur={() => dragging.current && settle()}
      />
      <div className="intensity-ends">
        <span>{t('Mild', 'Blago')}</span>
        <span>{t('Overwhelming', 'Nepodnošljivo')}</span>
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

// The line under "One thing at a time.", fitted to their answers.
function intro(place, feelings, intensity, t) {
  if (intensity >= 9)
    return t(
      'This one is strong. Start with the first step, then the next. You only have to get through the next few minutes.',
      'Ova je jaka. Kreni od prvog koraka, pa sljedećeg. Treba da izdržiš samo narednih nekoliko minuta.',
    )
  if (place === 'work' || place === 'public')
    return t(
      'These are quiet things you can do without anyone noticing.',
      'Ovo su tihe stvari koje možeš uraditi a da niko ne primijeti.',
    )
  if (place === 'friends')
    return t(
      'You can do these without making a scene, and you don’t owe anyone an explanation.',
      'Ovo možeš uraditi bez pravljenja scene, i nikome ne duguješ objašnjenje.',
    )
  if (place === 'bed')
    return t(
      'Nights can feel long. Start small: you don’t even have to get up for the first one.',
      'Noći znaju biti duge. Kreni od malog: za prvi korak ne moraš ni ustati.',
    )
  if (feelings.includes('lonely'))
    return t(
      'Feeling alone makes cravings louder. Some of these are about being in touch with someone.',
      'Osjećaj usamljenosti pojačava žudnju. Neki od ovih koraka su o tome da budeš u kontaktu s nekim.',
    )
  if (feelings.includes('ashamed'))
    return t(
      'Shame makes cravings louder, and it isn’t the truth about you. Go gently with yourself while you try these.',
      'Stid pojačava žudnju, a nije istina o tebi. Ophodi se prema sebi blago dok ovo isprobavaš.',
    )
  if (feelings.includes('celebrating'))
    return t(
      'Good moments can bring cravings too. You can keep the good feeling without the part that costs you tomorrow.',
      'I lijepi trenuci mogu donijeti žudnju. Možeš zadržati dobar osjećaj, bez dijela koji te sutra košta.',
    )
  return t(
    'Try these one at a time. Skip anything that doesn’t feel right.',
    'Isprobaj jedno po jedno. Preskoči sve što ti ne odgovara.',
  )
}

// Screen 1: three questions.
function Questions({ answers, setAnswers, onStart }) {
  const { t } = useLanguage()
  const { place, feelings, intensity } = answers
  return (
    <>
      <h1>{t('Let’s get through this moment.', 'Hajde da prebrodimo ovaj trenutak.')}</h1>
      <p className="subtitle">
        {t(
          'Three quick questions, then something that fits where you are right now.',
          'Tri kratka pitanja, a onda nešto što odgovara tome gdje si sada.',
        )}
      </p>

      <form
        className="card craving-card"
        onSubmit={(event) => {
          event.preventDefault()
          onStart()
        }}
      >
        <ChoiceGroup
          label={t('Where are you right now?', 'Gdje si trenutno?')}
          options={PLACES}
          value={place}
          onChange={(id) => setAnswers({ ...answers, place: id })}
        />
        <MultiChoiceGroup
          label={t('What are you feeling?', 'Šta osjećaš?')}
          options={FEELINGS}
          values={feelings}
          max={MAX_FEELINGS}
          onChange={(ids) => setAnswers({ ...answers, feelings: ids })}
        />
        <IntensitySlider
          id="intensity-before"
          label={t('How strong is the craving?', 'Koliko je jaka žudnja?')}
          value={intensity}
          onChange={(value) => setAnswers({ ...answers, intensity: value })}
        />
        <button type="submit" className="button craving-submit">
          {t('Find something that helps', 'Pronađi nešto što pomaže')}
        </button>
      </form>

      <p className="not-ready">
        {t('Rather talk to someone?', 'Želiš li radije s nekim razgovarati?')}{' '}
        <a href={telLink(talkLine.phone)}>
          {t('Call', 'Nazovi')} {talkLine.name}, {talkLine.phone}
        </a>
        {t(', free and anonymous.', ', besplatno i anonimno.')}
      </p>
    </>
  )
}

// Screen 2: the session, one step at a time.
function Session({ answers, round, startedAt, onFinish, onRestart }) {
  const { t, lang } = useLanguage()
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
      <h1>{t('One thing at a time.', 'Jedno po jedno.')}</h1>
      <p className="subtitle">{intro(place, feelings, intensity, t)}</p>

      {intensity >= 9 && (
        <p className="strong-note">
          {t('If it feels like too much, you can call', 'Ako ti je previše, možeš odmah nazvati')}{' '}
          <a href={telLink(talkLine.phone)}>
            {talkLine.name} {t('on', 'na')} {talkLine.phone}
          </a>
          {t(' right now.', '.')}
        </p>
      )}

      <div className="card session-card">
        <div className="session-top">
          <span>
            {t(`Step ${index + 1} of ${steps.length}`, `Korak ${index + 1} od ${steps.length}`)}
          </span>
          <span>
            {minutes < 1
              ? t('Just started', 'Tek počelo')
              : t(`${minutes} min so far`, `Do sada ${count(minutes, [], ['minuta', 'minute', 'minuta'], lang)}`)}
          </span>
        </div>

        <ol className="session-dots" aria-hidden="true">
          {steps.map((s, i) => (
            <li key={s.id} className={i <= index ? 'on' : ''} />
          ))}
        </ol>

        <h2 className="session-title">{t(step.title)}</h2>
        <p className="session-body">{t(step.body)}</p>

        {step.call && (
          <a className="button session-call" href={telLink(talkLine.phone)}>
            {t('Call', 'Nazovi')} {talkLine.phone}
          </a>
        )}
        {step.link && (!step.link.places || step.link.places.includes(place)) && (
          <p className="session-link">
            <Link to={step.link.to}>{t(step.link.label)} →</Link>
          </p>
        )}

        <div className="session-actions">
          {spare.length > 0 && (
            <button type="button" className="button secondary" onClick={swap}>
              {t('Try something else', 'Probaj nešto drugo')}
            </button>
          )}
          <button type="button" className="button" onClick={() => (isLast ? onFinish() : setIndex(index + 1))}>
            {isLast ? t('Done', 'Gotovo') : t('Done, next', 'Gotovo, dalje')}
          </button>
        </div>
      </div>

      <p className="not-ready">
        <button type="button" className="link-button" onClick={onRestart}>
          {t('Change my answers', 'Promijeni odgovore')}
        </button>
      </p>
    </>
  )
}

// Screen 3: how strong is it now? Saved so they can see their own pattern later.
function CheckIn({ before, startedAt, onAgain, onRestart }) {
  const { t, lang } = useLanguage()
  const [after, setAfter] = useState(before)
  const [saved, setSaved] = useState(false)
  // Worked out once, when this screen opens.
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
        <h1>{lower ? t('It came down.', 'Popustilo je.') : t('You’re still here.', 'I dalje si tu.')}</h1>
        <p className="subtitle">
          {lower
            ? t(
                `From ${before} to ${after} in about ${minutes} minutes. That’s what cravings do when you give them time.`,
                `Sa ${before} na ${after} za otprilike ${count(minutes, [], ['minutu', 'minute', 'minuta'], lang)}. To žudnja radi kad joj daš vremena.`,
              )
            : t(
                'It hasn’t eased yet, and that’s okay. Some cravings take longer. You don’t have to sit with it alone.',
                'Još nije popustilo, i to je u redu. Neke žudnje traju duže. Ne moraš kroz to prolaziti bez podrške.',
              )}
        </p>

        {!lower && (
          <div className="talk-now">
            <div>
              <p className="talk-now-label">{t('Talk to someone', 'Razgovaraj s nekim')}</p>
              <p className="talk-now-name">
                {talkLine.name} · {t('free · anonymous', 'besplatno · anonimno')}
              </p>
            </div>
            <a className="button talk-now-button" href={telLink(talkLine.phone)}>
              {t('Call', 'Nazovi')} {talkLine.phone}
            </a>
          </div>
        )}

        <div className="actions craving-after">
          <button type="button" className="button secondary" onClick={onRestart}>
            {t('Start again', 'Kreni ispočetka')}
          </button>
          <button type="button" className="button" onClick={() => onAgain(after)}>
            {lower ? t('One more round', 'Još jedan krug') : t('Try a few more things', 'Probaj još nekoliko stvari')}
          </button>
        </div>

        {timesThrough > 1 && (
          <p className="checked-note">
            {t(
              `You’ve checked in here ${timesThrough} times. Only you can see this.`,
              `Ovdje imaš ${count(timesThrough, [], ['bilješku', 'bilješke', 'bilješki'], lang)}. Ovo vidiš samo ti.`,
            )}
          </p>
        )}
      </>
    )
  }

  return (
    <>
      <h1>{t('How is it now?', 'Kako je sada?')}</h1>
      <p className="subtitle">
        {t(
          `You started at ${before}/10. No right answer, just notice where it is.`,
          `Na početku je bilo ${before}/10. Nema tačnog odgovora, samo primijeti gdje je sada.`,
        )}
      </p>

      <div className="card craving-card">
        <IntensitySlider
          id="intensity-after"
          label={t('How strong is it now?', 'Koliko je jaka sada?')}
          value={after}
          onChange={setAfter}
        />
        <button type="button" className="button craving-submit" onClick={save}>
          {t('Check in', 'Zabilježi')}
        </button>
      </div>
    </>
  )
}

function Cravings() {
  const [screen, setScreen] = useState('ask') // 'ask' | 'session' | 'check'
  const [answers, setAnswers] = useState({ place: 'home', feelings: ['stressed'], intensity: 1 })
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
