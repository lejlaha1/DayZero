import { supabase } from './supabase.js'
import { loadAll, replaceAll, STORAGE_KEYS } from './storage.js'

// Keeps this browser and the account in step.
// The account holds one row per person in the "user_data" table:
// all of their DayZero data as a single JSON object.

// After logging in: combine what's in the account with what's in this browser.
// For each kind of data the account's copy wins; anything only in this
// browser (for example progress from before making an account) is kept.
// Craving check-ins are a list that only grows, so both lists are combined:
// none made in this browser is lost, even if it never reached the account.
export async function pullAndMerge(userId) {
  const { data: row, error } = await supabase.from('user_data').select('data').eq('user_id', userId).maybeSingle()
  if (error) throw error

  const local = loadAll()
  const remote = row?.data ?? {}
  const merged = { ...local, ...remote }
  const log = combineCheckIns(local[STORAGE_KEYS.cravingLog], remote[STORAGE_KEYS.cravingLog])
  if (log) merged[STORAGE_KEYS.cravingLog] = log

  replaceAll(merged)
  await push(userId)

  // true if anything in this browser changed, so the page can refresh
  return JSON.stringify(local) !== JSON.stringify(merged)
}

// Every check-in from both lists, once each (same time = same check-in), oldest first.
function combineCheckIns(local, remote) {
  if (!Array.isArray(local) && !Array.isArray(remote)) return null
  const byDate = new Map()
  for (const entry of [...(remote ?? []), ...(local ?? [])]) if (entry?.date) byDate.set(entry.date, entry)
  return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date))
}

// Copy everything in this browser to the account.
export async function push(userId) {
  const { error } = await supabase
    .from('user_data')
    .upsert({ user_id: userId, data: loadAll(), updated_at: new Date().toISOString() })
  if (error) throw error
}
