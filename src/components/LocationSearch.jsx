import { useId, useRef, useState } from 'react'
import { TOWNS, searchTowns, hasServices, serviceTownFor, nearest } from '../data/cities.js'
import { useLanguage } from '../i18n/useLanguage.js'

// More than this far from every town on the list = probably not in Bosnia and Herzegovina.
const OUTSIDE_BIH_KM = 60

// "Where are you?": type a town (with suggestions) or use the device's location.
// The location is only compared with the town list on this device; it is never sent or saved.
function LocationSearch({ town, onChange }) {
  const { t } = useLanguage()
  const [query, setQuery] = useState(town?.name ?? '')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [locating, setLocating] = useState(false)
  const [note, setNote] = useState('')
  const input = useRef(null)
  const listId = useId()

  const matches = searchTowns(query)

  function pick(next) {
    setQuery(next.name)
    setOpen(false)
    setNote('')
    onChange(next)
  }

  function clear() {
    setQuery('')
    setNote('')
    onChange(null)
    input.current?.focus()
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpen(true)
      setActive((index) => Math.min(index + 1, matches.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter' && open && matches[active]) {
      event.preventDefault()
      pick(matches[active])
    } else if (event.key === 'Escape') {
      setOpen(false)
    }
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setNote(
        t(
          'This browser can’t share a location. Type your town instead.',
          'Ovaj pretraživač ne može podijeliti lokaciju. Upiši svoje mjesto.',
        ),
      )
      return
    }
    setLocating(true)
    setNote('')
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false)
        const point = { lat: position.coords.latitude, lon: position.coords.longitude }
        const closest = nearest(point, TOWNS)
        if (closest.km > OUTSIDE_BIH_KM) {
          setNote(
            t(
              'You seem to be outside Bosnia and Herzegovina. Type a town to see support there.',
              'Izgleda da si izvan Bosne i Hercegovine. Upiši mjesto da vidiš podršku tamo.',
            ),
          )
          return
        }
        pick(closest.town)
      },
      () => {
        setLocating(false)
        setNote(
          t('Couldn’t get your location. You can type your town instead.', 'Lokacija nije dostupna. Možeš upisati svoje mjesto.'),
        )
      },
      { timeout: 10000, maximumAge: 10 * 60 * 1000 },
    )
  }

  // What each suggestion says under the town name.
  function hint(option) {
    if (hasServices(option)) return null
    const { town: near, km } = serviceTownFor(option)
    const rounded = Math.max(5, Math.round(km / 5) * 5)
    return t(`Nearest support: ${near.name}, about ${rounded} km`, `Najbliža podrška: ${near.name}, oko ${rounded} km`)
  }

  return (
    <div className="location-search">
      <label htmlFor={`${listId}-input`} className="location-label">
        {t('Where are you?', 'Gdje se nalaziš?')}
      </label>
      <div className="location-row">
        <div className="location-combo">
          <input
            ref={input}
            id={`${listId}-input`}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-autocomplete="list"
            aria-expanded={open && matches.length > 0}
            aria-controls={listId}
            aria-activedescendant={open && matches[active] ? `${listId}-${matches[active].id}` : undefined}
            placeholder={t('Type a town, e.g. Tuzla', 'Upiši mjesto, npr. Tuzla')}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            onKeyDown={handleKeyDown}
          />
          {query && (
            <button type="button" className="location-clear" aria-label={t('Clear town', 'Obriši mjesto')} onClick={clear}>
              ×
            </button>
          )}

          {open && matches.length > 0 && (
            <ul className="location-options" id={listId} role="listbox">
              {matches.map((option, index) => (
                <li
                  key={option.id}
                  id={`${listId}-${option.id}`}
                  role="option"
                  aria-selected={index === active}
                  className={index === active ? 'active' : undefined}
                  // mousedown, not click: it fires before the input loses focus and closes the list.
                  onMouseDown={(event) => {
                    event.preventDefault()
                    pick(option)
                  }}
                  onMouseEnter={() => setActive(index)}
                >
                  <span>{option.name}</span>
                  {hint(option) && <small>{hint(option)}</small>}
                </li>
              ))}
            </ul>
          )}
          {open && query && matches.length === 0 && (
            <p className="location-options location-none">
              {t(
                'No town by that name on our list yet. Try the nearest bigger town.',
                'Tog mjesta još nema na našem spisku. Probaj najbliži veći grad.',
              )}
            </p>
          )}
        </div>

        <button type="button" className="button secondary location-me" onClick={useMyLocation} disabled={locating}>
          {locating ? t('Finding you…', 'Tražim lokaciju…') : t('Use my location', 'Koristi moju lokaciju')}
        </button>
      </div>

      {note && (
        <p className="location-note" role="status">
          {note}
        </p>
      )}
    </div>
  )
}

export default LocationSearch
