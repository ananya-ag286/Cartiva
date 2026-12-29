import { useWishlist } from '../context/WishlistContext'
import Icon from './Icon'
export default function SaveButton({ product }) {
  const { saved, toggle } = useWishlist()
  return (
    <button
      className="save"
      aria-label={'Save ' + product.title + ' to wishlist'}
      aria-pressed={saved.some((item) => item.id === product.id)}
      onClick={() => toggle(product)}
    >
      <Icon name="heart" />
    </button>
  )
}
