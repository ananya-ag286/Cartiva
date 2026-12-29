import { useState } from 'react'
export default function Checkout() {
  const [checked, setChecked] = useState(false)
  function submit(event) {
    event.preventDefault()
    setChecked(true)
  }
  return (
    <details>
      <summary className="button">Demo checkout</summary>
      <form
        autoComplete="off"
        onChange={() => setChecked(false)}
        onSubmit={submit}
      >
        <small>Use sample details. Nothing is sent or saved.</small>
        <label>
          Full name
          <input required pattern=".*\S.*" />
        </label>
        <label>
          Email
          <input required type="email" />
        </label>
        <label>
          Shipping address
          <input required pattern=".*\S.*" />
        </label>
        <button>Check details</button>
        {checked && (
          <p role="status">
            Demo complete. No order was placed or payment taken.
          </p>
        )}
      </form>
    </details>
  )
}
