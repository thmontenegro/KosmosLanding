import { useState, useEffect } from 'react'

// Module-level theme state and subscribers so multiple hook instances
// stay in sync when the theme changes.
let moduleTheme
const subscribers = new Set()

function detectInitialTheme() {
  try {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('site-theme') : null
    if (stored) return stored
  } catch (e) {}
  if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

if (typeof window !== 'undefined') {
  moduleTheme = detectInitialTheme()
  try {
    document.documentElement.setAttribute('data-theme', moduleTheme)
  } catch (e) {}
}

function notifySubscribers(t) {
  subscribers.forEach((fn) => {
    try { fn(t) } catch (e) {}
  })
}

function setModuleTheme(t) {
  moduleTheme = t
  try {
    document.documentElement.setAttribute('data-theme', t)
    localStorage.setItem('site-theme', t)
  } catch (e) {}
  notifySubscribers(t)
}

export default function useTheme() {
  const [theme, setLocalTheme] = useState(() => moduleTheme || detectInitialTheme())

  useEffect(() => {
    const handle = (t) => setLocalTheme(t)
    subscribers.add(handle)
    // ensure current value is synced
    if (moduleTheme && moduleTheme !== theme) setLocalTheme(moduleTheme)
    return () => subscribers.delete(handle)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const setTheme = (t) => {
    if (t === moduleTheme) return
    setModuleTheme(t)
  }

  return [theme, setTheme]
}
