import { createContext, useContext } from 'react'
import useStoredItems from '../hooks/useStoredItems'
const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)
export function CartProvider({ children }) {
  const [items, setItems] = useStoredItems(
    'cartiva.cart',
    (item) =>
      Number.isSafeInteger(item.quantity) &&
      item.quantity > 0 &&
      Number.isSafeInteger(Math.round(item.price * 100) * item.quantity),
  )
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  function add(product) {
    setItems((current) => {
      if (!current.some((item) => item.id === product.id))
        return [...current, { ...product, quantity: 1 }]
      return current.map((item) =>
        item.id === product.id && Number.isSafeInteger(item.quantity + 1)
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    })
  }
  function decrease(id) {
    setItems((current) =>
      current.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    )
  }
  function remove(id) {
    setItems((current) => current.filter((item) => item.id !== id))
  }
  return (
    <CartContext.Provider value={{ items, count, add, decrease, remove }}>
      {children}
    </CartContext.Provider>
  )
}
