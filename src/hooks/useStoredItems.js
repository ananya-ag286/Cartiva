import { useState, useEffect } from 'react'
function validProduct(item) {
  return (
    Number.isSafeInteger(item?.id) &&
    item.id > 0 &&
    typeof item.title === 'string' &&
    item.title.trim() &&
    typeof item.image === 'string' &&
    item.image.startsWith('https://fakestoreapi.com/') &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.category === 'string' &&
    Number.isFinite(item.rating?.rate) &&
    Number.isInteger(item.rating.count)
  )
}
function restore(key, validate) {
  try {
    const data = JSON.parse(localStorage.getItem(key))
    if (!Array.isArray(data)) return []
    const seen = new Set()
    return data.filter((item) => {
      if (!validProduct(item) || !validate(item) || seen.has(item.id))
        return false
      seen.add(item.id)
      return true
    })
  } catch {
    return []
  }
}
export default function useStoredItems(key, validate = () => true) {
  const [items, setItems] = useState(() => restore(key, validate))
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items))
    } catch {
      return
    }
  }, [items, key])
  return [items, setItems]
}
