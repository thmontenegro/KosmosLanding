import { useEffect, useRef, useState } from 'react'
import Equipo from './routes/Equipo'
import Inicio from './routes/Inicio'
import Precios from './routes/Precios'
import Producto from './routes/Producto'
import Lyra from './routes/Lyra'
import SobreKOSMOS from './routes/SobreKOSMOS'
import kosmosLogo from './assets/icons/Kosmos Logo.svg'
import lightModeSvg from './assets/icons/lightMode.svg?raw'
import darkModeSvg from './assets/icons/darkMode.svg?raw'
import useTheme from './hooks/useTheme'
import './App.css'

const NAV_ITEMS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#producto', label: 'Producto' },
  { href: '#precios', label: 'Precios' },
  { href: '#sobre-ia', label: 'Lyra' },
  { href: '#equipo', label: 'Equipo' },
  { href: '#sobre-kosmos', label: 'KOSMOS' },
]

function App() {
  const isNavigatingRef = useRef(false)
  const navigationTargetRef = useRef(null)
  const navigationTimeoutRef = useRef(null)

  const finishNavigation = () => {
    if (navigationTimeoutRef.current) {
      window.clearTimeout(navigationTimeoutRef.current)
    }

    navigationTimeoutRef.current = window.setTimeout(() => {
      isNavigatingRef.current = false
    }, 650)
  }

  const scrollToHash = (hash, behavior = 'smooth') => {
    if (hash === '#inicio') {
      window.scrollTo({
        top: 0,
        behavior,
      })

      return
    }

    const targetSection = document.querySelector(hash)

    if (!targetSection) {
      return
    }

    const topbar = document.querySelector('.topbar')
    const targetHeading = targetSection.querySelector('h1, h2, h3')
    const anchorTarget = targetHeading ?? targetSection
    const topbarHeight = topbar?.offsetHeight ?? 0
    const extraOffset = 28
    const nextTop = window.scrollY + anchorTarget.getBoundingClientRect().top - topbarHeight - extraOffset

    window.scrollTo({
      top: Math.max(0, nextTop),
      behavior,
    })
  }

  const alignHashSection = (hash, behavior = 'smooth') => {
    requestAnimationFrame(() => {
      scrollToHash(hash, behavior)
    })
  }

  const handleAnchorNavigation = (hash) => {
    isNavigatingRef.current = true
    navigationTargetRef.current = hash.replace('#', '')
    setActiveHash(hash)

    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash)
    }

    alignHashSection(hash)
    finishNavigation()
  }

  const [activeHash, setActiveHash] = useState(window.location.hash || '#inicio')

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    const topbar = document.querySelector('.topbar')
    const topbarHeight = topbar?.offsetHeight ?? 0

    const obsMarginTop = -(topbarHeight + 8)

    const observer = new IntersectionObserver(
      (entries) => {
        // If user is navigating via click, prioritize the navigation target
        if (isNavigatingRef.current && navigationTargetRef.current) {
          const targetId = navigationTargetRef.current
          const match = entries.find((e) => e.target && e.target.id === targetId && e.isIntersecting)
          if (match) {
            const id = `#${targetId}`
            setActiveHash((current) => {
              if (current !== id) {
                if (window.location.hash !== id) {
                  window.history.replaceState(null, '', id)
                }
                return id
              }
              return current
            })
            // clear the intended navigation target and finish navigation
            navigationTargetRef.current = null
            finishNavigation()
            return
          }
          // otherwise ignore observer while navigating
          return
        }

        const visible = entries.filter((e) => e.isIntersecting && e.target)
        if (visible.length === 0) return

        const offset = topbarHeight + 8
        let best = null
        let bestDist = Infinity

        visible.forEach((entry) => {
          const top = entry.boundingClientRect.top
          const dist = Math.abs(top - offset)
          if (dist < bestDist) {
            bestDist = dist
            best = entry
          }
        })

        if (best && best.target && best.target.id) {
          const id = `#${best.target.id}`
          setActiveHash((current) => {
            if (current !== id) {
              if (window.location.hash !== id) {
                window.history.replaceState(null, '', id)
              }
              return id
            }
            return current
          })
        }
      },
      {
        root: null,
        rootMargin: `${obsMarginTop}px 0px -40% 0px`,
        threshold: 0.01,
      },
    )

    const observed = []
    NAV_ITEMS.forEach((item) => {
      const section = document.querySelector(item.href)
      if (!section) return
      const target = section.querySelector('h2') || section
      if (target && target.id) {
        observer.observe(target)
        observed.push(target)
      } else if (target) {
        // ensure target has an id for consistent hash behavior
        target.id = item.href.replace('#', '')
        observer.observe(target)
        observed.push(target)
      }
    })

    const handleHashChange = () => {
      const nextHash = window.location.hash || '#inicio'
      setActiveHash(nextHash)
      alignHashSection(nextHash)
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  // Keep CSS variable --anchor-offset synced with the real topbar height
  useEffect(() => {
    const setAnchorOffset = () => {
      const topbar = document.querySelector('.topbar')
      const h = topbar?.offsetHeight ?? 0
      document.documentElement.style.setProperty('--anchor-offset', `${h}px`)
    }

    setAnchorOffset()
    window.addEventListener('resize', setAnchorOffset)

    let ro
    try {
      ro = new ResizeObserver(setAnchorOffset)
      const tb = document.querySelector('.topbar')
      if (tb) ro.observe(tb)
    } catch (e) {
      // ResizeObserver may not be available in some environments — fall back to resize event only
    }

    return () => {
      window.removeEventListener('resize', setAnchorOffset)
      if (ro) ro.disconnect()
    }
  }, [])

  return (
    <>
      <header className="topbar">
        <div className="topbar-top">
          <div className="brand">
            <img src={kosmosLogo} alt="KOSMOS" className="brand-logo" />
          </div>

          <div className="topbar-controls">
            <InlineThemeToggle />
          </div>
        </div>

        <div className="nav-wrapper">
          <nav aria-label="Main navigation">
            <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className={item.href === '#sobre-kosmos' ? 'kosmos-item' : ''}>
                <a
                  href={item.href}
                  className={activeHash === item.href ? 'active' : ''}
                  onClick={(event) => {
                    event.preventDefault()
                    handleAnchorNavigation(item.href)
                  }}
                >
                  {item.label}
                </a>
                {item.href === '#sobre-kosmos' ? (
                  <span className="theme-inline-desktop" aria-hidden="true">
                    <InlineThemeToggle />
                  </span>
                ) : null}
              </li>
            ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <Inicio onNavigate={handleAnchorNavigation} />
        <Producto />
        <Precios />
        <Lyra />
        <Equipo />
        <SobreKOSMOS />
      </main>

      <footer className="footer">
        <small>© 2026 Kosmic Team | Todos los derechos reservados</small>
      </footer>
    </>
  )
}

export default App

function InlineThemeToggle() {
  const [theme, setTheme] = useTheme()
  return (
    <button
      aria-pressed={theme === 'dark'}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="theme-toggle-inline"
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        marginLeft: '2rem',
        padding: 0,
        display: 'inline-flex',
        alignItems: 'center',
      }}
    >
      <span
        className="theme-icon"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: theme === 'dark' ? darkModeSvg : lightModeSvg }}
      />
    </button>
  )
}
