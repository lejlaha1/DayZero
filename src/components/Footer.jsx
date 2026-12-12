import { emergencyLine, talkLine } from '../data/helplines.js'

// Turns "080 05 03 05" into "080050305" for a tel: link.
const telLink = (phone) => `tel:${phone.replace(/\s/g, '')}`

// The footer is visible on every page so help is always one click away.
function Footer() {
  return (
    <footer className="footer">
      <p>
        In an emergency, call <a href={telLink(emergencyLine.phone)}><strong>{emergencyLine.phone}</strong></a>{' '}
        ({emergencyLine.name.toLowerCase()}). To talk to someone: <strong>{talkLine.name}</strong>{' '}
        <a href={telLink(talkLine.phone)}>{talkLine.phone}</a>, free and anonymous.
      </p>
      <p className="privacy-note">
        DayZero works without an account: your data stays on your device unless you choose to log in.
      </p>
    </footer>
  )
}

export default Footer
