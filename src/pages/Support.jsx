import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services, CATEGORIES, LAST_CHECKED } from '../data/supportServices.js'
import { emergencyLine, talkLine } from '../data/helplines.js'
import { addictions } from '../data/addictions.js'
import { getTown, serviceTownFor } from '../data/cities.js'
import LocationSearch from '../components/LocationSearch.jsx'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage.js'
import { useLanguage } from '../i18n/useLanguage.js'

// Turns "080 05 03 05" into "080050305" for a tel: link.
const telLink = (phone) => `tel:${phone.replace(/\s/g, '')}`

// "about 75 km", rounded so it doesn't look more exact than it is.
const roughKm = (km, t) => `${t('about', 'oko')} ${Math.max(5, Math.round(km / 5) * 5)} km`

// The town (or "Anywhere in BiH") shown on each card.
const placeOf = (service, t) => (service.nationwide ? t('Anywhere in BiH', 'Bilo gdje u BiH') : getTown(service.city)?.name)

// One service, with "what to expect" so reaching out feels less scary.
function ServiceCard({ service, isSaved, onToggleSave }) {
  const { t, lang } = useLanguage()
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
          {/* The names are already in Bosnian, so the English name is only shown in English. */}
          {lang === 'en' && <p className="service-english">{service.englishName}</p>}
        </div>
        <div className="service-tags">
          <span className="tag tag-place">{placeOf(service, t)}</span>
          {service.free && <span className="tag">{t('free', 'besplatno')}</span>}
          {service.anonymous && <span className="tag">{t('no name needed', 'bez imena')}</span>}
        </div>
      </header>

      {(service.where || service.when) && (
        <p className="service-meta">
          {[service.where, t(service.when)].filter(Boolean).join(' · ')}
        </p>
      )}

      <div className="expect">
        <p className="expect-label">{t('What to expect', 'Šta te očekuje')}</p>
        <p>{t(service.expect)}</p>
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
            <span>{t(contact.label)}</span> {contact.phone}
          </a>
        ))}
        {service.email && (
          <a className="contact-link" href={`mailto:${service.email}`}>
            <span>{t('Email', 'E-mail')}</span> {service.email}
          </a>
        )}
        {service.website && (
          <a className="contact-link" href={service.website} target="_blank" rel="noreferrer">
            <span>{t('Website', 'Web stranica')}</span> {new URL(service.website).hostname.replace('www.', '')}
          </a>
        )}
      </div>

      <div className="service-actions">
        <button type="button" className="button secondary" onClick={copyNumber}>
          {copied ? t('Copied ✓', 'Kopirano ✓') : t('Copy number', 'Kopiraj broj')}
        </button>
        <button type="button" className="button secondary" aria-pressed={isSaved} onClick={onToggleSave}>
          {isSaved ? t('Saved to my list ✓', 'Sačuvano na mojoj listi ✓') : t('Save to my list', 'Sačuvaj na listu')}
        </button>
      </div>
    </article>
  )
}

function Support() {
  const { t } = useLanguage()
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
    <section className="page page--centered support">
      <h1>{t('Find support', 'Pronađi pomoć')}</h1>
      <p className="subtitle">
        {t(
          "You don't have to do this alone, and you don't have to give your name. Services across Bosnia and Herzegovina.",
          'Kroz ovo ne moraš prolaziti bez ikoga, a ime ne moraš reći. Pomoć širom Bosne i Hercegovine.',
        )}
      </p>

      <div className="talk-now">
        <div>
          <p className="talk-now-label">{t('Need someone right now?', 'Treba ti neko odmah?')}</p>
          <p className="talk-now-name">
            {talkLine.name} · {t('free · anonymous', 'besplatno · anonimno')}
          </p>
        </div>
        <a className="button talk-now-button" href={telLink(talkLine.phone)}>
          {t('Call', 'Nazovi')} {talkLine.phone}
        </a>
        <p className="talk-now-emergency">
          {t('In danger right now? Call', 'U opasnosti si? Nazovi')}{' '}
          <a href={telLink(emergencyLine.phone)}>{emergencyLine.phone}</a>{' '}
          {t('(ambulance) or 122 (police).', '(hitna pomoć) ili 122 (policija).')}
        </p>
      </div>
      <p className="not-ready">
        {t('Not ready to talk?', 'Još ti nije do razgovora?')}{' '}
        <Link to="/quiet-room">{t('Sit in the Quiet Room →', 'Sjedni u Mirnu sobu →')}</Link>
      </p>

      <LocationSearch key={town?.id ?? 'all'} town={town} onChange={chooseTown} />
      {near && (
        <p className="location-summary">
          {near.town === town
            ? t(
                `Showing support in ${town.name}, and services you can use from anywhere.`,
                `Prikazana je pomoć za: ${town.name}, i ona koja je dostupna bilo gdje.`,
              )
            : t(
                `Nothing is listed in ${town.name} yet. Showing the nearest: ${near.town.name}, ${roughKm(near.km, t)} away, and services you can use from anywhere.`,
                `Za mjesto ${town.name} još nemamo ništa. Prikazano je najbliže mjesto: ${near.town.name} (${roughKm(near.km, t)} odavde) i pomoć koja je dostupna bilo gdje.`,
              )}{' '}
          <button type="button" className="link-button" onClick={() => chooseTown(null)}>
            {t('Show all of Bosnia and Herzegovina', 'Prikaži cijelu Bosnu i Hercegovinu')}
          </button>
        </p>
      )}

      <h2 className="support-heading">{t('What kind of help?', 'Kakva pomoć ti treba?')}</h2>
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
            <span className="door-title">{t(door.title)}</span>
            <span className="door-description">{t(door.description)}</span>
          </button>
        ))}
      </div>

      <div className="filters">
        <label className="filter-select">
          {t('For', 'Za')}
          <select value={forWhat} onChange={(event) => setForWhat(event.target.value)}>
            <option value="all">{t('anything', 'bilo šta')}</option>
            {addictions.map((addiction) => (
              <option key={addiction.id} value={addiction.id}>
                {t(addiction.label).toLowerCase()}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="filter-chip" aria-pressed={freeOnly} onClick={() => setFreeOnly(!freeOnly)}>
          {t('Free', 'Besplatno')}
        </button>
        <button type="button" className="filter-chip" aria-pressed={noNameOnly} onClick={() => setNoNameOnly(!noNameOnly)}>
          {t('No name needed', 'Bez imena')}
        </button>
        <button
          type="button"
          className="filter-chip saved-chip"
          aria-pressed={showSaved}
          onClick={() => setShowSaved(!showSaved)}
        >
          {t('My list', 'Moja lista')} ({saved.length})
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
              ? t(
                  'Your list is empty. Tap “Save to my list” on any service to keep it here, just for you.',
                  'Tvoja lista je prazna. Dodirni „Sačuvaj na listu” kod bilo kojeg kontakta i on će stajati ovdje, samo za tebe.',
                )
              : t(
                  'Nothing matches all of these. Try removing a filter. Plavi telefon above is always there for anything.',
                  'Ništa ne odgovara svim odabranim filterima. Probaj ukloniti neki. Plavi telefon gore je uvijek tu, za šta god da ti treba.',
                )}
          </p>
        )}
      </div>

      <aside className="first-time">
        <h2>{t('First time reaching out?', 'Prvi put tražiš pomoć?')}</h2>
        <p>
          {t(
            'Most people are nervous the first time. You can bring a friend. You can say as little as you want. You can hang up or leave whenever you need to, and come back another day.',
            'Skoro svi su prvi put nervozni. Možeš povesti nekoga s kim ti je lahko. Možeš reći samo onoliko koliko želiš. Možeš prekinuti poziv ili otići kad god hoćeš, i vratiti se neki drugi dan.',
          )}
        </p>
      </aside>

      <p className="checked-note">
        {t(
          `Last checked ${t(LAST_CHECKED)}. Numbers and times can change, so it's worth confirming before you go.`,
          `Zadnji put provjereno: ${t(LAST_CHECKED)}. Brojevi i termini se mijenjaju, pa ih provjeri prije nego što kreneš.`,
        )}
      </p>
    </section>
  )
}

export default Support
