import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import CommunitySettings from '../components/CommunitySettings.jsx'
import { useLanguage } from '../i18n/useLanguage.js'

// Account: log in, create an account, or reset a forgotten password.
// When logged in, it shows the account and a way to log out.

const MIN_PASSWORD = 8

// Supabase's messages are written for developers; these are for people.
function friendly(error, t) {
  const message = error?.message ?? ''
  if (/invalid login credentials/i.test(message))
    return t(
      'That email and password don’t match. Check them and try again.',
      'E-mail ili lozinka nisu tačni. Provjeri ih i pokušaj opet.',
    )
  if (/email not confirmed/i.test(message))
    return t(
      'Please confirm your email first. Look for a message from DayZero in your inbox.',
      'Prvo potvrdi svoju e-mail adresu. Provjeri e-mail, tamo te čeka poruka od DayZero-a.',
    )
  if (/already registered|already been registered/i.test(message))
    return t(
      'There’s already an account with this email. Try logging in instead.',
      'Već postoji račun s ovom e-mail adresom. Probaj se prijaviti.',
    )
  if (/rate limit|too many/i.test(message))
    return t(
      'Too many tries in a short time. Wait a few minutes and try again.',
      'Previše pokušaja za kratko vrijeme. Sačekaj par minuta pa pokušaj opet.',
    )
  if (/fetch|network/i.test(message))
    return t('Couldn’t reach DayZero. Check your internet connection.', 'Ne možemo se povezati s DayZero-om. Provjeri internet.')
  return t('Something went wrong. Please try again.', 'Nešto je pošlo naopako. Pokušaj opet.')
}

function LoggedIn() {
  const { user, signOut, deleteAccount, syncFailed, communityLoaded } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  async function handleSignOut() {
    setBusy(true)
    await signOut()
    navigate('/')
  }

  async function handleDelete() {
    setBusy(true)
    setDeleteError('')
    try {
      await deleteAccount()
      navigate('/')
    } catch (error) {
      setDeleteError(
        /fetch|network/i.test(error?.message ?? '')
          ? t(
              'Couldn’t reach DayZero. Check your internet connection and try again.',
              'Ne možemo se povezati s DayZero-om. Provjeri internet pa pokušaj opet.',
            )
          : t(
              'Your account couldn’t be deleted just now. Nothing was removed. Please try again.',
              'Račun trenutno ne možemo obrisati. Ništa nije izbrisano. Pokušaj opet.',
            ),
      )
      setBusy(false)
    }
  }

  return (
    <>
      <h1>{t('Your account', 'Tvoj račun')}</h1>
      <p className="subtitle">
        {t(
          'Your progress, check-ins and saved lists are kept in your account, so you can pick up on any device.',
          'Tvoj napredak, bilješke i sačuvane liste čuvaju se na tvom računu, pa možeš nastaviti s bilo kojeg uređaja.',
        )}
      </p>

      <div className="card account-card">
        <p className="account-email">
          {t('Logged in as', 'Račun:')} <strong>{user.email}</strong>
        </p>
        <p className={syncFailed ? 'account-sync error' : 'account-sync'}>
          {syncFailed
            ? t(
                'Couldn’t save to your account just now. Your data is safe in this browser, and DayZero will try again on your next change.',
                'Trenutno ne možemo sačuvati na tvoj račun. Podaci su sigurni u ovom pretraživaču, a DayZero će pokušati opet kod sljedeće promjene.',
              )
            : t('Everything is saved to your account.', 'Sve je sačuvano na tvom računu.')}
        </p>
        <div className="actions account-actions">
          <button type="button" className="button secondary" onClick={handleSignOut} disabled={busy}>
            {busy ? t('Logging out…', 'Odjava…') : t('Log out', 'Odjavi se')}
          </button>
        </div>
        <p className="account-note">
          {t(
            'Logging out also clears DayZero from this browser, so no one else using it can see your data.',
            'Kad se odjaviš, DayZero se briše i iz ovog pretraživača, pa niko drugi ne može vidjeti tvoje podatke.',
          )}
        </p>
      </div>

      {/* Starts fresh once the Community profile has loaded, so the form shows the saved values. */}
      <CommunitySettings key={String(communityLoaded)} />

      <div className="card account-card account-delete">
        <h2>{t('Delete your account', 'Obriši svoj račun')}</h2>
        {!confirmingDelete ? (
          <>
            <p>
              {t(
                'This removes your login, everything saved in it and your Community posts and replies, for good. You can keep using DayZero without an account afterwards.',
                'Ovim zauvijek brišeš svoj račun, sve što je na njemu sačuvano i svoje objave i odgovore u Zajednici. DayZero i dalje možeš koristiti bez računa.',
              )}
            </p>
            <button
              type="button"
              className="button secondary danger"
              onClick={() => setConfirmingDelete(true)}
              disabled={busy}
            >
              {t('Delete my account', 'Obriši moj račun')}
            </button>
          </>
        ) : (
          <>
            <p>
              <strong>{t('Are you sure?', 'Sigurno to želiš?')}</strong>{' '}
              {t(
                'Your progress, check-ins, saved lists and Community posts will be deleted from your account and from this browser. This can’t be undone.',
                'Napredak, bilješke, sačuvane liste i objave u Zajednici bit će izbrisani s tvog računa i iz ovog pretraživača. To se ne može vratiti.',
              )}
            </p>
            {deleteError && (
              <p className="error" role="alert">
                {deleteError}
              </p>
            )}
            <div className="account-delete-actions">
              <button type="button" className="button danger" onClick={handleDelete} disabled={busy}>
                {busy ? t('Deleting…', 'Brišem…') : t('Yes, delete everything', 'Da, obriši sve')}
              </button>
              <button
                type="button"
                className="button secondary"
                onClick={() => {
                  setConfirmingDelete(false)
                  setDeleteError('')
                }}
                disabled={busy}
              >
                {t('Keep my account', 'Ne, zadrži račun')}
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )
}

function Account() {
  const { accountsEnabled, user, ready, signIn, signUp, sendPasswordReset } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [mode, setMode] = useState('in') // 'in' | 'up' | 'forgot'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  if (!ready) return <section className="page page--centered" aria-busy="true" />

  if (user) {
    return (
      <section className="page page--centered account-page">
        <LoggedIn />
      </section>
    )
  }

  function switchTo(next) {
    setMode(next)
    setError('')
    setNotice('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setNotice('')

    // No Supabase keys in .env yet: the form is visible, but there's nowhere to send it.
    if (!accountsEnabled) {
      setError(
        t(
          'Accounts aren’t connected yet, so you can’t log in for now. Craving help, the Quiet Room and support still work without an account.',
          'Računi još nisu uključeni, pa se trenutno ne možeš prijaviti. Pomoć kad dođe kriza, Mirna soba i kontakti za pomoć rade i bez računa.',
        ),
      )
      return
    }

    if (mode === 'up' && password.length < MIN_PASSWORD) {
      setError(t(`Choose a password with at least ${MIN_PASSWORD} characters.`, `Lozinka treba imati najmanje ${MIN_PASSWORD} znakova.`))
      return
    }

    setBusy(true)
    try {
      if (mode === 'in') {
        await signIn(email.trim(), password)
        navigate('/progress')
      } else if (mode === 'up') {
        const { needsConfirmation } = await signUp(email.trim(), password)
        if (needsConfirmation) {
          setNotice(
            t(
              `We sent a link to ${email.trim()}. Open it to confirm your account, then log in.`,
              `Poslali smo link na ${email.trim()}. Otvori ga da potvrdiš račun, pa se onda prijavi.`,
            ),
          )
          setMode('in')
          setPassword('')
        } else {
          navigate('/progress')
        }
      } else {
        await sendPasswordReset(email.trim())
        setNotice(
          t(
            `If there’s an account for ${email.trim()}, a link to choose a new password is on its way.`,
            `Ako postoji račun s adresom ${email.trim()}, link za novu lozinku stiže uskoro.`,
          ),
        )
      }
    } catch (err) {
      setError(friendly(err, t))
    } finally {
      setBusy(false)
    }
  }

  const heading = t(
    {
      in: { en: 'Welcome back', bs: 'Drago nam je da si opet tu' },
      up: { en: 'Create an account', bs: 'Napravi račun' },
      forgot: { en: 'Forgot your password?', bs: 'Zaboravljena lozinka?' },
    }[mode],
  )
  const intro = t(
    {
      in: {
        en: 'Log in to pick up where you left off, on any device.',
        bs: 'Prijavi se i nastavi tamo gdje je stalo, s bilo kojeg uređaja.',
      },
      up: {
        en: 'Keep your progress safe and use DayZero on your phone and computer. Anything you’ve already saved here comes with you.',
        bs: 'Sačuvaj svoj napredak i koristi DayZero i na telefonu i na računaru. Sve što je već sačuvano ovdje prelazi na tvoj račun.',
      },
      forgot: {
        en: 'Enter your email and we’ll send you a link to choose a new one.',
        bs: 'Upiši svoju e-mail adresu i poslat ćemo ti link za novu lozinku.',
      },
    }[mode],
  )
  const submitLabel = t(
    {
      in: { en: 'Log in', bs: 'Prijavi se' },
      up: { en: 'Create account', bs: 'Napravi račun' },
      forgot: { en: 'Send link', bs: 'Pošalji link' },
    }[mode],
  )

  return (
    <section className="page page--centered account-page">
      <h1>{heading}</h1>
      <p className="subtitle">{intro}</p>

      <form className="card form account-form" onSubmit={handleSubmit}>
        {notice && <p className="account-notice" role="status">{notice}</p>}

        <label htmlFor="account-email">{t('Email', 'E-mail')}</label>
        <input
          id="account-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        {mode !== 'forgot' && (
          <>
            <label htmlFor="account-password">{t('Password', 'Lozinka')}</label>
            <input
              id="account-password"
              type="password"
              autoComplete={mode === 'up' ? 'new-password' : 'current-password'}
              minLength={mode === 'up' ? MIN_PASSWORD : undefined}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            {mode === 'up' && (
              <p className="account-hint">
                {t(`At least ${MIN_PASSWORD} characters.`, `Najmanje ${MIN_PASSWORD} znakova.`)}
              </p>
            )}
          </>
        )}

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="button account-submit" disabled={busy}>
          {busy ? t('One moment…', 'Samo trenutak…') : submitLabel}
        </button>

        <div className="account-switch">
          {mode === 'in' && (
            <>
              <button type="button" className="link-button" onClick={() => switchTo('forgot')}>
                {t('Forgot password?', 'Zaboravljena lozinka?')}
              </button>
              <span>
                {t('New here?', 'Prvi put ovdje?')}{' '}
                <button type="button" className="link-button" onClick={() => switchTo('up')}>
                  {t('Create an account', 'Napravi račun')}
                </button>
              </span>
            </>
          )}
          {mode !== 'in' && (
            <button type="button" className="link-button" onClick={() => switchTo('in')}>
              {t('Back to log in', 'Nazad na prijavu')}
            </button>
          )}
        </div>
      </form>

      {mode === 'up' && (
        <p className="checked-note account-privacy">
          {t(
            'Your email is only used to log you in and to reset your password. It’s never shown to anyone or used for newsletters.',
            'Tvoju e-mail adresu koristimo samo za prijavu i promjenu lozinke. Niko je ne vidi i ne šaljemo ti reklame.',
          )}
        </p>
      )}
      <p className="not-ready">
        {t(
          'Craving help, the Quiet Room and support work without an account.',
          'Pomoć kad dođe kriza, Mirna soba i kontakti za pomoć rade i bez računa.',
        )}{' '}
        <Link to="/">{t('Continue without one', 'Nastavi bez računa')}</Link>
      </p>
    </section>
  )
}

export default Account
