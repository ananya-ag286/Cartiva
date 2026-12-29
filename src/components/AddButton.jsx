import { useCart } from '../context/CartContext'
import Icon from './Icon'
export default function AddButton({ product }) {
  const { add } = useCart()
  return (
    <button className="add" onClick={() => add(product)}>
      <Icon name="cart" />
      Add to Cart
    </button>
  )
}
