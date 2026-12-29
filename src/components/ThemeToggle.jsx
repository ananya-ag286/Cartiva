import { useState, useLayoutEffect } from 'react'
import Icon from './Icon'

function initialTheme() {
  try {
    return localStorage.getItem('cartiva.theme') === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(initialTheme)
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('cartiva.theme', theme)
    } catch {
      return
    }
  }, [theme])

  return (
    <button
      className="theme-toggle"
      aria-label={'Switch to ' + nextTheme + ' mode'}
      onClick={() => setTheme(nextTheme)}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  )
}
