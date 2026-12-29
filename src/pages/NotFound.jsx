import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <section className="message">
      <small>404</small>
      <h1>Page not found</h1>
      <Link className="button" to="/">
        Back to Home
      </Link>
    </section>
  )
}
