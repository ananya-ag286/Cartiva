export default function RequestStatus({ request, label }) {
  if (request.loading)
    return (
      <p role="status" className="message">
        Loading {label}…
      </p>
    )
  return (
    <div role="alert" className="message">
      <p style={{ color: '#B83C3C' }}>
        We couldn’t load {label}. Please try again.
      </p>
      <button onClick={request.retry}>Try again</button>
    </div>
  )
}
