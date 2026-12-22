import { useState } from 'react'
import { Link } from 'react-router-dom'
import { loadData, STORAGE_KEYS } from '../utils/storage.js'
import { getTimeSince } from '../utils/time.js'
import { useAuth } from '../auth/useAuth.js'
import { useLanguage, count } from '../i18n/useLanguage.js'

// PHOTOS: put your images in  public/images/  with these exact names.
// Until a photo exists, a soft gradient in the palette colours shows instead.
// Rule: no drinks, cigarettes, casinos or screens with bets in any photo (they can trigger cravings).
const PHOTOS = {
  hero: '/images/hero.jpg',
  cravings: '/images/explore-cravings.jpg',
  quiet: '/images/explore-quiet.jpg',
  experience: '/images/explore-experience.jpg',
  support: '/images/explore-support.jpg',
}

// Simple line icons, drawn in the current text colour.
const icons = {
  wave: (
    <path d="M3 12c2.5-4 5.5-4 8 0s5.5 4 8 0" />
  ),
  quiet: (
    <>
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="12" cy="12" r="8" opacity="0.5" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5" />
      <circle cx="16.5" cy="9.5" r="2.4" />
      <path d="M15.5 14.6c2.2-.2 4 1.1 4.8 3.9" />
    </>
  ),
}

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

const HERO_POINTS = [
  {
    icon: 'wave',
    title: { en: 'Get through cravings', bs: 'Izdrži krizu' },
    text: { en: 'Tools for the next ten minutes.', bs: 'Pomoć za narednih deset minuta.' },
  },
  {
    icon: 'quiet',
    title: { en: 'Find a quiet moment', bs: 'Pronađi trenutak mira' },
    text: { en: 'A calm room, no words needed.', bs: 'Mirna soba u kojoj ne moraš ništa reći.' },
  },
  {
    icon: 'people',
    title: { en: 'Feel supported', bs: 'Pomoć je blizu' },
    text: { en: 'Real help across Bosnia and Herzegovina.', bs: 'Prava pomoć širom Bosne i Hercegovine.' },
  },
]

const EXPLORE = [
  {
    to: '/cravings',
    photo: PHOTOS.cravings,
    tone: 'sage',
    title: { en: 'Craving Help', bs: 'Kad dođe kriza' },
    text: { en: 'Get through the next few minutes.', bs: 'Izguraj narednih par minuta.' },
  },
  {
    to: '/quiet-room',
    photo: PHOTOS.quiet,
    tone: 'night',
    title: { en: 'Quiet Room', bs: 'Mirna soba' },
    text: { en: 'Breathe, rest, and just be.', bs: 'Diši, odmori se i samo budi tu.' },
  },
  {
    to: '/experience-room',
    photo: PHOTOS.experience,
    tone: 'dusk',
    title: { en: 'Experience Room', bs: 'Soba za vježbu' },
    text: { en: 'Practise saying no before it counts.', bs: 'Uvježbaj kako reći „ne” prije nego što zatreba.' },
  },
  {
    to: '/support',
    photo: PHOTOS.support,
    tone: 'mist',
    title: { en: 'Find Support', bs: 'Pronađi pomoć' },
    text: { en: 'Helplines, groups and professionals.', bs: 'Telefoni za pomoć, grupe i stručnjaci.' },
  },
]

// The front page: a calm introduction to DayZero.
function Home() {
  const { user } = useAuth()
  const { t, lang } = useLanguage()
  // Read once when the page opens: if they've started, greet them with their day count.
  const [savedDays] = useState(() => {
    const profile = loadData(STORAGE_KEYS.profile, null)
    return profile ? getTimeSince(profile.startDate, new Date()).days : null
  })
  // Progress belongs to an account, so the count only shows when logged in.
  const days = user ? savedDays : null
  const hasStarted = days !== null

  return (
    <div className="home">
      <section className="hero" style={{ '--photo': `url(${PHOTOS.hero})` }}>
        <div className="hero-inner">
          <div className="hero-text">
            <h1>
              {t(
                <>
                  A fresh start <br />
                  is <em>possible.</em>
                </>,
                <>
                  Novi početak <br />
                  je <em>moguć.</em>
                </>,
              )}
            </h1>
            <p className="hero-lead">
              {t(
                'Count your days, get through cravings and find real support across Bosnia and Herzegovina, wherever you are on your journey.',
                'Broji svoje dane, izdrži krize i pronađi pravu pomoć širom Bosne i Hercegovine, gdje god da se nalaziš na svom putu.',
              )}
            </p>
            <div className="hero-actions">
              <Link to="/progress" className="button hero-primary">
                {hasStarted
                  ? `${t('See my progress', 'Moj napredak')} · ${count(days, ['day', 'days'], ['dan', 'dana', 'dana'], lang)}`
                  : t('Start my Day Zero', 'Započni svoj Dan nula')}{' '}
                →
              </Link>
              <Link to="/cravings" className="button hero-secondary">
                {t('I need help right now', 'Treba mi pomoć odmah')}
              </Link>
            </div>
          </div>

          <ul className="hero-points">
            {HERO_POINTS.map((point) => (
              <li key={point.icon}>
                <Icon name={point.icon} />
                <span>
                  <strong>{t(point.title)}</strong>
                  {t(point.text)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="home-inner">
        <section className="explore">
          <div className="explore-head">
            <h2>{t('Explore DayZero', 'Upoznaj DayZero')}</h2>
            <Link to="/progress">{t('My progress', 'Moj napredak')} →</Link>
          </div>
          <div className="explore-grid">
            {EXPLORE.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`explore-card tone-${item.tone}`}
                style={{ '--photo': `url(${item.photo})` }}
              >
                <span className="explore-text">
                  <strong>{t(item.title)}</strong>
                  <span>{t(item.text)}</span>
                </span>
                <span className="explore-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="setback">
          <h2>{t('A setback is not starting over.', 'Pad ne znači da počinješ od nule.')}</h2>
          <p>
            {t(
              "Recovery isn't a straight line. DayZero won't judge a bad day. If you slip, you start a new Day Zero, and everything you learned comes with you.",
              'Oporavak nije prava linija. DayZero te neće osuđivati zbog lošeg dana. Ako ti se omakne, kreneš od novog Dana nula, a sve naučeno ostaje s tobom.',
            )}
          </p>
        </section>
      </div>
    </div>
  )
}

export default Home
