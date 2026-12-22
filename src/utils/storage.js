// Helpers for saving data in the browser's localStorage.
// localStorage only stores text, so we convert objects to JSON and back.
// Without an account, nothing leaves this browser. With an account, every save
// is also copied to the account (see utils/sync.js) so it works on any device.

export const STORAGE_KEYS = {
  profile: 'dayzero-profile',
  plan: 'dayzero-tonight-plan',
  quietMood: 'dayzero-quiet-mood',
  quietVisits: 'dayzero-quiet-visits',
  savedSupport: 'dayzero-saved-support',
  cravingLog: 'dayzero-craving-log',
  supportTown: 'dayzero-support-town',
  hiddenPosts: 'dayzero-hidden-posts',
}

// Functions to call after every save (the account sync uses this).
const listeners = new Set()

export function onSave(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    // If the saved data is broken, start fresh instead of crashing the app
    return fallback
  }
}

export function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
  listeners.forEach((listener) => listener(key))
}

// Everything DayZero has saved in this browser, as one object.
export function loadAll() {
  const all = {}
  for (const key of Object.values(STORAGE_KEYS)) {
    const value = loadData(key, null)
    if (value !== null) all[key] = value
  }
  return all
}

// Replace what's in this browser with the given data (without triggering a sync).
export function replaceAll(data) {
  for (const key of Object.values(STORAGE_KEYS)) {
    if (data[key] === undefined) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(data[key]))
  }
}

// Remove everything DayZero saved in this browser (used when logging out).
export function clearAll() {
  for (const key of Object.values(STORAGE_KEYS)) localStorage.removeItem(key)
}
