import { useEffect, useRef, useState } from 'react'
import { supabase, accountsEnabled } from '../utils/supabase.js'
import { clearAll, onSave, STORAGE_KEYS } from '../utils/storage.js'
import { pullAndMerge, push } from '../utils/sync.js'
import { getMyProfile, refreshSharedJourney } from '../utils/community.js'
import { AuthContext } from './useAuth.js'

// Where "Quick exit" sends the tab: an everyday page that gives nothing away.
const QUICK_EXIT_URL = 'https://www.google.com/'

// Keeps track of who is logged in (if anyone) and provides the actions for
// logging in and out. Any component can read it with useAuth() from ./useAuth.js.

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(!accountsEnabled) // nothing to wait for without accounts
  const [syncFailed, setSyncFailed] = useState(false)
  // Goes up whenever saved data in this browser was replaced, so pages re-read it.
  const [dataVersion, setDataVersion] = useState(0)
  const pulledFor = useRef(null)
  // The person's pen name and sharing choice in the Community (null = not joined yet).
  const [communityProfile, setCommunityProfile] = useState(null)
  const [communityLoaded, setCommunityLoaded] = useState(false)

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
          // Community is separate: if it isn't set up, everything else still works.
          try {
            await refreshSharedJourney(nextUser.id)
            setCommunityProfile(await getMyProfile(nextUser.id))
          } catch {
            setCommunityProfile(null)
          }
          setCommunityLoaded(true)
        }, 0)
      }
      if (!nextUser) {
        pulledFor.current = null
        setCommunityProfile(null)
        setCommunityLoaded(false)
      }
    })
    return () => data.subscription.unsubscribe()
  }, [])

  // While logged in, copy every save to the account (bundled, one second after the last save).
  // A craving check-in is copied straight away, and anything still waiting is sent
  // when the tab is hidden or closed, so it isn't left behind in this browser.
  useEffect(() => {
    if (!user) return
    let timer
    let pending = false
    let progressChanged = false

    function flush() {
      clearTimeout(timer)
      if (!pending) return
      pending = false
      push(user.id).then(
        () => setSyncFailed(false),
        () => setSyncFailed(true),
      )
      // If they share their progress in the Community, keep it up to date there too.
      if (progressChanged) {
        progressChanged = false
        refreshSharedJourney(user.id)
          .then(() => getMyProfile(user.id))
          .then(setCommunityProfile, () => {})
      }
    }

    const stop = onSave((key) => {
      if (key === STORAGE_KEYS.profile) progressChanged = true
      pending = true
      clearTimeout(timer)
      if (key === STORAGE_KEYS.cravingLog) flush()
      else timer = setTimeout(flush, 1000)
    })

    function onHide() {
      if (document.visibilityState === 'hidden') flush()
    }
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('pagehide', flush)
    return () => {
      // (Logging out saves first itself; a late save after that would send an empty browser.)
      stop()
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onHide)
      window.removeEventListener('pagehide', flush)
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

  // Quick exit: for someone in public who needs DayZero off the screen right now.
  // The page goes blank at once; behind that, the last changes are saved (but never
  // waited on for long), the login and this browser's data are cleared, and the tab
  // moves to a neutral site. replace() means the Back button doesn't lead back here.
  function quickExit() {
    document.documentElement.style.visibility = 'hidden'
    document.title = 'New tab'
    const leave = () => window.location.replace(QUICK_EXIT_URL)
    const saveLast = user ? push(user.id).catch(() => {}) : Promise.resolve()
    const tooLong = new Promise((resolve) => setTimeout(resolve, 1500))
    Promise.race([saveLast, tooLong])
      .then(() => (user ? supabase?.auth.signOut({ scope: 'local' }) : null))
      .catch(() => {})
      .finally(() => {
        clearAll()
        leave()
      })
  }

  // Deletes the login and everything stored in the account, then clears this browser.
  // Uses the delete_my_account function from supabase/schema.sql.
  async function deleteAccount() {
    const { error } = await supabase.rpc('delete_my_account')
    if (error) throw error
    // The account no longer exists, so only end the session in this browser.
    await supabase.auth.signOut({ scope: 'local' }).catch(() => {})
    clearAll()
    setDataVersion((v) => v + 1)
  }

  const value = {
    accountsEnabled,
    user,
    ready,
    syncFailed,
    dataVersion,
    communityProfile,
    communityLoaded,
    setCommunityProfile,
    signUp,
    signIn,
    signOut,
    quickExit,
    deleteAccount,
    sendPasswordReset,
    updatePassword,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
