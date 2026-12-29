import Checkout from '../components/Checkout'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { money } from '../format'
import { ProductImage } from '../components/ProductInfo'
const subtotal = (item) => Math.round(item.price * 100) * item.quantity
function CartItem({ item }) {
  const { add, decrease, remove } = useCart()
  return (
    <article className="surface cart-item">
      <ProductImage product={item} />
      <div>
        <Link to={'/product/' + item.id}>
          <h2>{item.title}</h2>
        </Link>
        <p className="muted">{money(item.price)} each</p>
        <button className="remove" onClick={() => remove(item.id)}>
          Remove
        </button>
      </div>
      <div className="row quantity">
        <button
          aria-label={'Decrease quantity of ' + item.title}
          disabled={item.quantity === 1}
          onClick={() => decrease(item.id)}
        >
          −
        </button>
        {item.quantity}
        <button
          aria-label={'Increase quantity of ' + item.title}
          onClick={() => add(item)}
        >
          +
        </button>
      </div>
      <strong>{money(subtotal(item) / 100)}</strong>
    </article>
  )
}
export default function Cart() {
  const { items } = useCart()
  const total = items.reduce((sum, item) => sum + subtotal(item), 0)
  if (!items.length)
    return (
      <section className="message">
        <h1>Your cart is empty</h1>
        <Link className="button" to="/">
          Continue Shopping
        </Link>
      </section>
    )
  return (
    <>
      <h1>Shopping cart</h1>
      <div className="basket">
        <div>
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <aside className="surface summary">
          <h2>Order summary</h2>
          <div className="row between">
            Total<strong className="grand">{money(total / 100)}</strong>
          </div>
          <Checkout />
          <Link to="/">Continue Shopping</Link>
        </aside>
      </div>
    </>
  )
}
