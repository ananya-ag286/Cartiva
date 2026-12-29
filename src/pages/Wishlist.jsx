import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useWishlist } from '../context/WishlistContext'
export default function Wishlist() {
  const { saved } = useWishlist()
  return (
    <>
      <h1>Wishlist</h1>
      {saved.length ? (
        <div className="grid">
          {saved.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      ) : (
        <section className="message">
          <p>Use the heart on a product to save it here.</p>
          <Link className="button" to="/">
            Continue Shopping
          </Link>
        </section>
      )}
    </>
  )
}
