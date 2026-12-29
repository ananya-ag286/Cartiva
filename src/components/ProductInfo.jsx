export function Rating({ rating }) {
  return (
    <span className="rating">
      <span aria-label="Rating">★</span> {rating.rate}{' '}
      <span className="muted">({rating.count})</span>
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
