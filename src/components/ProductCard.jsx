import { Link } from 'react-router-dom'
import { money, categoryName } from '../format'
import { ProductImage, Rating } from './ProductInfo'
export default function ProductCard({ product }) {
  return (
    <article className="card">
      <Link to={'/product/' + product.id}>
        <ProductImage product={product} />
        <div className="row between">
          <small>{categoryName(product.category)}</small>
          <Rating rating={product.rating} />
        </div>
        <h2>{product.title}</h2>
      </Link>
      <div className="row between">
        <strong className="price">{money(product.price)}</strong>
      </div>
    </article>
  )
}
