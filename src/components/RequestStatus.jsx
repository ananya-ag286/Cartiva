export default function RequestStatus({ request, label }) {
  if (request.loading)
    return (
      <p role="status" className="message">
        Loading {label}…
      </p>
    )
  return (
    <div role="alert" className="message">
      <p className="error">We couldn’t load {label}. Please try again.</p>
      <button onClick={request.retry}>Try again</button>
    </div>
  )
}
