import SaveButton from '../components/SaveButton'
import AddButton from '../components/AddButton'
import { Link, useParams, useLocation } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import RequestStatus from '../components/RequestStatus'
import { ProductImage, Rating } from '../components/ProductInfo'
import { money, categoryName } from '../format'
export default function ProductDetails() {
  const { id } = useParams()
  const { state } = useLocation()
  const valid = /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id))
  const request = useFetch(valid ? '/' + id : null)
  const product = request.data
  return (
    <>
      <Link className="back" to={'/' + (state?.search || '')}>
        ← Back to Products
      </Link>
      {request.loading || request.error ? (
        <RequestStatus request={request} label="product details" />
      ) : product?.id === Number(id) ? (
        <article className="details">
          <div className="surface">
            <ProductImage product={product} />
          </div>
          <div className="summary">
            <small>{categoryName(product.category)}</small>
            <h1>{product.title}</h1>
            <Rating rating={product.rating} />
            <strong className="price">{money(product.price)}</strong>
            <p>{product.description}</p>
            <div className="row">
              <AddButton product={product} />
              <SaveButton product={product} />
            </div>
          </div>
        </article>
      ) : (
        <h1 className="message">Product not found</h1>
      )}
    </>
  )
}
