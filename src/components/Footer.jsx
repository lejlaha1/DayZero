import { emergencyLine, talkLine } from '../data/helplines.js'
import { useLanguage } from '../i18n/useLanguage.js'

// Turns "080 05 03 05" into "080050305" for a tel: link.
const telLink = (phone) => `tel:${phone.replace(/\s/g, '')}`

// The footer is visible on every page so help is always one click away.
function Footer() {
  const { t } = useLanguage()
  const emergency = <a href={telLink(emergencyLine.phone)}><strong>{emergencyLine.phone}</strong></a>
  const talk = <a href={telLink(talkLine.phone)}>{talkLine.phone}</a>

  return (
    <footer className="footer">
      <p>
        {t(
          <>
            In an emergency, call the ambulance on {emergency}. To talk to someone: <strong>{talkLine.name}</strong>{' '}
            {talk}, free and anonymous.
          </>,
          <>
            U hitnom slučaju zovi Hitnu pomoć na {emergency}. Ako ti treba neko za razgovor:{' '}
            <strong>{talkLine.name}</strong> {talk}, besplatno i anonimno.
          </>,
        )}
      </p>
      <p className="privacy-note">
        {t(
          'Craving help, the Quiet Room and support work without an account. Your progress is kept privately in your own account.',
          'Pomoć kad dođe kriza, Mirna soba i kontakti za pomoć rade bez računa. Tvoj napredak se čuva privatno, na tvom računu.',
        )}
      </p>
    </footer>
  )
}

export default Footer
