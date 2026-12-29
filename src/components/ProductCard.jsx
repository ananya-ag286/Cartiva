import SaveButton from './SaveButton'
import AddButton from '../components/AddButton'
import { Link, useLocation } from 'react-router-dom'
import { money, categoryName } from '../format'
import { ProductImage, Rating } from './ProductInfo'
export default function ProductCard({ product }) {
  const { search } = useLocation()
  return (
    <article className="card">
      <SaveButton product={product} />
      <Link state={{ search }} to={'/product/' + product.id}>
        <ProductImage product={product} />
        <div className="row between">
          <small>{categoryName(product.category)}</small>
          <Rating rating={product.rating} />
        </div>
        <h2>{product.title}</h2>
      </Link>
      <div className="row between">
        <strong className="price">{money(product.price)}</strong>
        <AddButton product={product} />
      </div>
    </article>
  )
}
