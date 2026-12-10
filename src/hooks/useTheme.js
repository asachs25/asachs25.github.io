import { useEffect, useState } from 'react'

// Light/dark mode.
// - The starting value is whatever index.html already set (saved choice, or dark).
// - Changing it updates <html data-bs-theme="..."> and saves it in localStorage.
export default function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-bs-theme') || 'dark',
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Some browsers block storage (e.g. private mode). The toggle still works.
    }
  }, [theme])

  function toggleTheme() {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return { theme, toggleTheme }
}
