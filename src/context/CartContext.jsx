import { createContext, useContext, useState } from 'react'
const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)
export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  function add(product) {
    setItems((current) => {
      if (!current.some((item) => item.id === product.id))
        return [...current, { ...product, quantity: 1 }]
      return current.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    })
  }
  return (
    <CartContext.Provider value={{ items, count, add }}>
      {children}
    </CartContext.Provider>
  )
}
