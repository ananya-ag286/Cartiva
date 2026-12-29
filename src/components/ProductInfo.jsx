export function Rating({ rating }) {
  return (
    <span className="rating">
      <span role="img" aria-label="Rating out of five">
        ★
      </span>{' '}
      {rating.rate}{' '}
      <span className="muted" title="Rating count">
        ({rating.count})
      </span>
    </span>
  )
}
export function ProductImage({ product }) {
  return (
    <img
      className="product-image"
      src={product.image}
      alt={product.title}
      onError={(event) => {
        event.currentTarget.src = '/bag.svg'
      }}
    />
  )
}
