import { createContext, useContext } from 'react'
import useStoredItems from '../hooks/useStoredItems'
const WishlistContext = createContext(null)
export const useWishlist = () => useContext(WishlistContext)
export function WishlistProvider({ children }) {
  const [saved, setSaved] = useStoredItems('cartiva.wishlist')
  function toggle(product) {
    setSaved((current) =>
      current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : [...current, product],
    )
  }
  return (
    <WishlistContext.Provider value={{ saved, toggle }}>
      {children}
    </WishlistContext.Provider>
  )
}
