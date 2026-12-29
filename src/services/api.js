export async function getStoreData(path, signal) {
  const response = await fetch('https://fakestoreapi.com/products' + path, {
    signal,
  })
  if (response.status === 404 || response.status === 204) return null
  if (!response.ok) throw new Error('Store unavailable')
  const text = await response.text()
  return text.trim() ? JSON.parse(text) : null
}
