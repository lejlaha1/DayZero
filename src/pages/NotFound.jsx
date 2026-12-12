import { Link } from 'react-router-dom'

// Shown when the URL doesn't match any page.
function NotFound() {
  return (
    <section className="page">
      <h1>Page not found</h1>
      <Link to="/" className="button">Back to home</Link>
    </section>
  )
}

export default NotFound
