import { supabase } from './supabase.js'
import { loadAll, replaceAll } from './storage.js'

// Keeps this browser and the account in step.
// The account holds one row per person in the "user_data" table:
// all of their DayZero data as a single JSON object.

// After logging in: combine what's in the account with what's in this browser.
// For each kind of data the account's copy wins; anything only in this
// browser (for example progress from before making an account) is kept.
export async function pullAndMerge(userId) {
  const { data: row, error } = await supabase.from('user_data').select('data').eq('user_id', userId).maybeSingle()
  if (error) throw error

  const local = loadAll()
  const remote = row?.data ?? {}
  const merged = { ...local, ...remote }

  replaceAll(merged)
  await push(userId)

  // true if anything in this browser changed, so the page can refresh
  return JSON.stringify(local) !== JSON.stringify(merged)
}

// Copy everything in this browser to the account.
export async function push(userId) {
  const { error } = await supabase
    .from('user_data')
    .upsert({ user_id: userId, data: loadAll(), updated_at: new Date().toISOString() })
  if (error) throw error
}
