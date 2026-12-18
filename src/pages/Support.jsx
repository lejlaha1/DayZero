import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services, CATEGORIES, LAST_CHECKED } from '../data/supportServices.js'
import { emergencyLine, talkLine } from '../data/helplines.js'
import { addictions } from '../data/addictions.js'
import { getTown, serviceTownFor } from '../data/cities.js'
import LocationSearch from '../components/LocationSearch.jsx'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage.js'

// Turns "080 05 03 05" into "080050305" for a tel: link.
const telLink = (phone) => `tel:${phone.replace(/\s/g, '')}`

// "about 75 km", rounded so it doesn't look more exact than it is.
const roughKm = (km) => `about ${Math.max(5, Math.round(km / 5) * 5)} km`

// The town (or "Anywhere in BiH") shown on each card.
const placeOf = (service) => (service.nationwide ? 'Anywhere in BiH' : getTown(service.city)?.name)

// One service, with "what to expect" so reaching out feels less scary.
function ServiceCard({ service, isSaved, onToggleSave }) {
  const [copied, setCopied] = useState(false)
  const firstPhone = service.contacts?.[0]?.phone ?? service.locations?.[0]?.phone

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(firstPhone)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Copying can be blocked by the browser; the number is still visible on the card.
    }
  }

  return (
    <article className="service-card">
      <header className="service-head">
        <div>
          <h3>{service.name}</h3>
          <p className="service-english">{service.englishName}</p>
        </div>
        <div className="service-tags">
          <span className="tag tag-place">{placeOf(service)}</span>
          {service.free && <span className="tag">free</span>}
          {service.anonymous && <span className="tag">no name needed</span>}
        </div>
      </header>

      {(service.where || service.when) && (
        <p className="service-meta">
          {[service.where, service.when].filter(Boolean).join(' · ')}
        </p>
      )}

      <div className="expect">
        <p className="expect-label">What to expect</p>
        <p>{service.expect}</p>
      </div>

      {service.locations && (
        <ul className="locations">
          {service.locations.map((location) => (
            <li key={location.area}>
              <strong>{location.area}</strong>
              <span>{location.address}</span>
              <a href={telLink(location.phone)}>{location.phone}</a>
            </li>
          ))}
        </ul>
      )}

      <div className="service-contacts">
        {service.contacts?.map((contact) => (
          <a key={contact.phone} className="contact-link" href={telLink(contact.phone)}>
            <span>{contact.label}</span> {contact.phone}
          </a>
        ))}
        {service.email && (
          <a className="contact-link" href={`mailto:${service.email}`}>
            <span>Email</span> {service.email}
          </a>
        )}
        {service.website && (
          <a className="contact-link" href={service.website} target="_blank" rel="noreferrer">
            <span>Website</span> {new URL(service.website).hostname.replace('www.', '')}
          </a>
        )}
      </div>

      <div className="service-actions">
        <button type="button" className="button secondary" onClick={copyNumber}>
          {copied ? 'Copied ✓' : 'Copy number'}
        </button>
        <button type="button" className="button secondary" aria-pressed={isSaved} onClick={onToggleSave}>
          {isSaved ? 'Saved to my list ✓' : 'Save to my list'}
        </button>
      </div>
    </article>
  )
}

function Support() {
  // Start with what this person is quitting, if they've set up their profile.
  const [forWhat, setForWhat] = useState(() => loadData(STORAGE_KEYS.profile, null)?.addictionId ?? 'all')
  const [category, setCategory] = useState('all')
  const [freeOnly, setFreeOnly] = useState(false)
  const [noNameOnly, setNoNameOnly] = useState(false)
  const [showSaved, setShowSaved] = useState(false)
  const [saved, setSaved] = useState(() => loadData(STORAGE_KEYS.savedSupport, []))
  // The town they searched for last time (null = all of Bosnia and Herzegovina).
  const [town, setTown] = useState(() => getTown(loadData(STORAGE_KEYS.supportTown, null)))

  // Where services are actually shown: their town, or the nearest one with services.
  const near = town ? serviceTownFor(town) : null

  function chooseTown(next) {
    setTown(next)
    setShowSaved(false)
    saveData(STORAGE_KEYS.supportTown, next?.id ?? null)
  }

  function toggleSave(id) {
    const next = saved.includes(id) ? saved.filter((savedId) => savedId !== id) : [...saved, id]
    setSaved(next)
    saveData(STORAGE_KEYS.savedSupport, next)
  }

  const results = services.filter((service) => {
    if (showSaved) return saved.includes(service.id)
    if (near && !service.nationwide && service.city !== near.town.id) return false
    if (category !== 'all' && !service.categories.includes(category)) return false
    if (forWhat !== 'all' && !service.for.includes('any') && !service.for.includes(forWhat)) return false
    if (freeOnly && !service.free) return false
    if (noNameOnly && !service.anonymous) return false
    return true
  })
  // With a town chosen, the local services come first, then the ones that work from anywhere.
  if (near && !showSaved) results.sort((a, b) => Number(Boolean(a.nationwide)) - Number(Boolean(b.nationwide)))

  return (
    <section className="page support">
      <h1>Find support</h1>
      <p className="subtitle">
        You don't have to do this alone, and you don't have to give your name. Services across Bosnia and
        Herzegovina.
      </p>

      <div className="talk-now">
        <div>
          <p className="talk-now-label">Need someone right now?</p>
          <p className="talk-now-name">
            {talkLine.name} · free · anonymous
          </p>
        </div>
        <a className="button talk-now-button" href={telLink(talkLine.phone)}>
          Call {talkLine.phone}
        </a>
        <p className="talk-now-emergency">
          In danger right now? Call <a href={telLink(emergencyLine.phone)}>{emergencyLine.phone}</a> (ambulance) or 122 (police).
        </p>
      </div>
      <p className="not-ready">
        Not ready to talk? <Link to="/quiet-room">Sit in the Quiet Room →</Link>
      </p>

      <LocationSearch key={town?.id ?? 'all'} town={town} onChange={chooseTown} />
      {near && (
        <p className="location-summary">
          {near.town === town
            ? `Showing support in ${town.name}, and services you can use from anywhere.`
            : `Nothing is listed in ${town.name} yet. Showing the nearest: ${near.town.name}, ${roughKm(near.km)} away, and services you can use from anywhere.`}{' '}
          <button type="button" className="link-button" onClick={() => chooseTown(null)}>
            Show all of Bosnia and Herzegovina
          </button>
        </p>
      )}

      <h2 className="support-heading">What kind of help?</h2>
      <div className="door-grid">
        {CATEGORIES.map((door) => (
          <button
            key={door.id}
            type="button"
            className={category === door.id && !showSaved ? 'door active' : 'door'}
            aria-pressed={category === door.id && !showSaved}
            onClick={() => {
              setShowSaved(false)
              setCategory(category === door.id ? 'all' : door.id)
            }}
          >
            <span className="door-title">{door.title}</span>
            <span className="door-description">{door.description}</span>
          </button>
        ))}
      </div>

      <div className="filters">
        <label className="filter-select">
          For
          <select value={forWhat} onChange={(event) => setForWhat(event.target.value)}>
            <option value="all">anything</option>
            {addictions.map((addiction) => (
              <option key={addiction.id} value={addiction.id}>
                {addiction.label.toLowerCase()}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="filter-chip" aria-pressed={freeOnly} onClick={() => setFreeOnly(!freeOnly)}>
          Free
        </button>
        <button type="button" className="filter-chip" aria-pressed={noNameOnly} onClick={() => setNoNameOnly(!noNameOnly)}>
          No name needed
        </button>
        <button
          type="button"
          className="filter-chip saved-chip"
          aria-pressed={showSaved}
          onClick={() => setShowSaved(!showSaved)}
        >
          My list ({saved.length})
        </button>
      </div>

      <div className="service-list">
        {results.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isSaved={saved.includes(service.id)}
            onToggleSave={() => toggleSave(service.id)}
          />
        ))}

        {results.length === 0 && (
          <p className="no-results">
            {showSaved
              ? "Your list is empty. Tap “Save to my list” on any service to keep it here, just for you."
              : 'Nothing matches all of these. Try removing a filter. Plavi telefon above is always there for anything.'}
          </p>
        )}
      </div>

      <aside className="first-time">
        <h2>First time reaching out?</h2>
        <p>
          Most people are nervous the first time. You can bring a friend. You can say as little as you
          want. You can hang up or leave whenever you need to, and come back another day.
        </p>
      </aside>

      <p className="checked-note">
        Last checked {LAST_CHECKED}. Numbers and times can change, so it's worth confirming before you go.
      </p>
    </section>
  )
}

export default Support
