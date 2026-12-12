import { createClient } from '@supabase/supabase-js'

// Accounts are stored with Supabase (a hosted database with email login).
// The two values come from the .env file. See .env.example and supabase/README.md.
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// If they aren't set yet, accounts are simply turned off and DayZero
// keeps working the way it always did: everything on this device.
export const supabase = url && anonKey ? createClient(url, anonKey) : null
export const accountsEnabled = supabase !== null
