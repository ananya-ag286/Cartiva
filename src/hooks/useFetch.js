import { useEffect, useState } from 'react'
import { getStoreData } from '../services/api'
export default function useFetch(path) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (path === null) return
    const controller = new AbortController()
    const { signal } = controller
    getStoreData(path, signal)
      .then((data) => {
        if (!signal.aborted) setResult({ path, attempt, data })
      })
      .catch(() => {
        if (!signal.aborted) setResult({ path, attempt, error: true })
      })
    return () => controller.abort()
  }, [path, attempt])
  if (path === null) return { data: null }
  if (result?.path !== path || result.attempt !== attempt)
    return { loading: true }
  return { ...result, retry: () => setAttempt((n) => n + 1) }
}
