import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import Icon from './Icon'
export default function AddButton({ product }) {
  const { add } = useCart()
  const [added, setAdded] = useState(0)
  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(0), 1500)
    return () => clearTimeout(timer)
  }, [added])
  function handleAdd() {
    add(product)
    setAdded((n) => n + 1)
  }
  return (
    <button className="add" aria-live="polite" onClick={handleAdd}>
      <Icon name="cart" />
      {added ? 'Added' : 'Add to Cart'}
    </button>
  )
}
