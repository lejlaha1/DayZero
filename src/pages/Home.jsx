import { useState } from 'react'
import { Link } from 'react-router-dom'
import { loadData, STORAGE_KEYS } from '../utils/storage.js'
import { getTimeSince } from '../utils/time.js'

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
  { icon: 'wave', title: 'Get through cravings', text: 'Tools for the next ten minutes.' },
  { icon: 'quiet', title: 'Find a quiet moment', text: 'A calm room, no words needed.' },
  { icon: 'people', title: 'Feel supported', text: 'Real help in Sarajevo.' },
]

const PROMISES = [
  { title: 'No account needed.', text: 'Use all of DayZero without giving a name or email.' },
  { title: 'Your data, your choice.', text: 'Kept in this browser, or in your own account if you make one.' },
  { title: 'Made for Sarajevo.', text: 'Real, local services, checked by hand.' },
]

const EXPLORE = [
  { to: '/cravings', photo: PHOTOS.cravings, tone: 'sage', title: 'Craving Help', text: 'Get through the next few minutes.' },
  { to: '/quiet-room', photo: PHOTOS.quiet, tone: 'night', title: 'Quiet Room', text: 'Breathe, rest, and just be.' },
  { to: '/experience-room', photo: PHOTOS.experience, tone: 'dusk', title: 'Experience Room', text: 'Practise saying no before it counts.' },
  { to: '/support', photo: PHOTOS.support, tone: 'mist', title: 'Find Support', text: 'Helplines, groups and professionals.' },
]

// The front page: a calm introduction to DayZero.
function Home() {
  // Read once when the page opens: if they've started, greet them with their day count.
  const [days] = useState(() => {
    const profile = loadData(STORAGE_KEYS.profile, null)
    return profile ? getTimeSince(profile.startDate, new Date()).days : null
  })
  const hasStarted = days !== null

  return (
    <div className="home">
      <section className="hero" style={{ '--photo': `url(${PHOTOS.hero})` }}>
        <div className="hero-inner">
          <div className="hero-text">
            <h1>
              A fresh start <br />
              is <em>possible.</em>
            </h1>
            <p className="hero-lead">
              Count your days, get through cravings and find real support in Sarajevo. No account
              needed, wherever you are on your journey.
            </p>
            <div className="hero-actions">
              <Link to="/progress" className="button hero-primary">
                {hasStarted ? `See my progress · ${days} ${days === 1 ? 'day' : 'days'}` : 'Start my Day Zero'} →
              </Link>
              <Link to="/cravings" className="button hero-secondary">
                I need help right now
              </Link>
            </div>
          </div>

          <ul className="hero-points">
            {HERO_POINTS.map((point) => (
              <li key={point.title}>
                <Icon name={point.icon} />
                <span>
                  <strong>{point.title}</strong>
                  {point.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="home-inner">
        <section className="not-alone">
          <div className="not-alone-intro">
            <h2>You're not alone.</h2>
            <p>And you don't have to tell anyone who you are to get help.</p>
          </div>
          {PROMISES.map((promise) => (
            <div key={promise.title} className="not-alone-item">
              <strong>{promise.title}</strong>
              <span>{promise.text}</span>
            </div>
          ))}
        </section>

        <section className="explore">
          <div className="explore-head">
            <h2>Explore DayZero</h2>
            <Link to="/progress">My progress →</Link>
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
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </span>
                <span className="explore-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="setback">
          <h2>A setback is not starting over.</h2>
          <p>
            Recovery isn't a straight line. DayZero won't judge a bad day. If you slip, you start a new
            Day Zero, and everything you learned comes with you.
          </p>
        </section>
      </div>
    </div>
  )
}

export default Home
