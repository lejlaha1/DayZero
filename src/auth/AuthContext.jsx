import { useEffect, useRef, useState } from 'react'
import { supabase, accountsEnabled } from '../utils/supabase.js'
import { clearAll, onSave } from '../utils/storage.js'
import { pullAndMerge, push } from '../utils/sync.js'
import { AuthContext } from './useAuth.js'

// Keeps track of who is logged in (if anyone) and provides the actions for
// logging in and out. Any component can read it with useAuth() from ./useAuth.js.

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(!accountsEnabled) // nothing to wait for without accounts
  const [syncFailed, setSyncFailed] = useState(false)
  // Goes up whenever saved data in this browser was replaced, so pages re-read it.
  const [dataVersion, setDataVersion] = useState(0)
  const pulledFor = useRef(null)

  // Follow the login state (also restores a login from an earlier visit).
  useEffect(() => {
    if (!accountsEnabled) return
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      const nextUser = session?.user ?? null
      setUser(nextUser)
      setReady(true)

      // Bring the account's data into this browser once per login.
      // (Run outside this callback, as Supabase recommends.)
      if (nextUser && pulledFor.current !== nextUser.id) {
        pulledFor.current = nextUser.id
        setTimeout(async () => {
          try {
            const changed = await pullAndMerge(nextUser.id)
            if (changed) setDataVersion((v) => v + 1)
            setSyncFailed(false)
          } catch {
            setSyncFailed(true)
          }
        }, 0)
      }
      if (!nextUser) pulledFor.current = null
    })
    return () => data.subscription.unsubscribe()
  }, [])

  // While logged in, copy every save to the account (bundled, one second after the last save).
  useEffect(() => {
    if (!user) return
    let timer
    const stop = onSave(() => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        push(user.id).then(
          () => setSyncFailed(false),
          () => setSyncFailed(true),
        )
      }, 1000)
    })
    return () => {
      stop()
      clearTimeout(timer)
    }
  }, [user])

  async function signUp(email, password) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: window.location.origin },
    })
    if (error) throw error
    // With email confirmation on, there's no session until they click the link.
    return { needsConfirmation: !data.session }
  }

  async function signIn(email, password) {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }

  async function sendPasswordReset(email) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    if (error) throw error
  }

  async function updatePassword(password) {
    const { error } = await supabase.auth.updateUser({ password })
    if (error) throw error
  }

  // Logging out also clears this browser, so the next person on a shared
  // phone or computer can't see anything. It's all still in the account.
  async function signOut() {
    if (user) await push(user.id).catch(() => {})
    await supabase.auth.signOut()
    clearAll()
    setDataVersion((v) => v + 1)
  }

  const value = {
    accountsEnabled,
    user,
    ready,
    syncFailed,
    dataVersion,
    signUp,
    signIn,
    signOut,
    sendPasswordReset,
    updatePassword,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
