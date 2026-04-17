import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Equipo from './routes/Equipo'
import Inicio from './routes/Inicio'
import Precios from './routes/Precios'
import Producto from './routes/Producto'
import Lyra from './routes/Lyra'
import SobreKOSMOS from './routes/SobreKOSMOS'
import kosmosLogo from './assets/icons/Kosmos Logo.svg'
import './App.css'

const NAV_ITEMS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#producto', label: 'Producto' },
  { href: '#precios', label: 'Precios' },
  { href: '#sobre-ia', label: 'Lyra' },
  { href: '#equipo', label: 'Equipo' },
  { href: '#sobre-kosmos', label: 'Sobre KOSMOS' },
]

function App() {
  const navLinksRef = useRef(null)
  const navItemRefs = useRef({})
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

      window.setTimeout(() => {
        scrollToHash(hash, 'auto')
      }, 220)
    })
  }

  const handleAnchorNavigation = (hash) => {
    setActiveHash(hash)

    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash)
    }

    alignHashSection(hash)
  }

  const [activeHash, setActiveHash] = useState(window.location.hash || '#inicio')
  const [navIndicatorStyle, setNavIndicatorStyle] = useState({
    width: 0,
    transform: 'translateX(0px)',
    opacity: 0,
  })

  useEffect(() => {
    const handleHashChange = () => {
      const nextHash = window.location.hash || '#inicio'

      setActiveHash(nextHash)
      alignHashSection(nextHash)
    }

    window.addEventListener('hashchange', handleHashChange)

    alignHashSection(window.location.hash || '#inicio', 'auto')

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    let ticking = false

    const syncActiveSection = () => {
      const topbar = document.querySelector('.topbar')
      const topbarHeight = topbar?.offsetHeight ?? 0
      const activationOffset = topbarHeight + 110
      const scrollPosition = window.scrollY + activationOffset

      let nextHash = NAV_ITEMS[0].href

      NAV_ITEMS.forEach((item) => {
        const section = document.querySelector(item.href)

        if (!section) {
          return
        }

        const sectionTop = section.offsetTop

        if (scrollPosition >= sectionTop) {
          nextHash = item.href
        }
      })

      setActiveHash((currentHash) => (currentHash === nextHash ? currentHash : nextHash))

      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash)
      }

      ticking = false
    }

    const handleScroll = () => {
      if (ticking) {
        return
      }

      ticking = true
      window.requestAnimationFrame(syncActiveSection)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    syncActiveSection()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useLayoutEffect(() => {
    const updateNavIndicator = () => {
      const navElement = navLinksRef.current
      const activeLink = navItemRefs.current[activeHash]

      if (!navElement || !activeLink) {
        setNavIndicatorStyle((currentStyle) => ({
          ...currentStyle,
          opacity: 0,
        }))
        return
      }

      const navBounds = navElement.getBoundingClientRect()
      const linkBounds = activeLink.getBoundingClientRect()
      const offsetX = linkBounds.left - navBounds.left

      setNavIndicatorStyle({
        width: linkBounds.width,
        transform: `translateX(${offsetX}px)`,
        opacity: 1,
      })
    }

    updateNavIndicator()
    window.addEventListener('resize', updateNavIndicator)

    return () => window.removeEventListener('resize', updateNavIndicator)
  }, [activeHash])

  return (
    <>
      <header className="topbar">
        <div className="brand">
          <img src={kosmosLogo} alt="KOSMOS" className="brand-logo" />
        </div>
        <nav aria-label="Main navigation">
          <ul className="nav-links" ref={navLinksRef}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={activeHash === item.href ? 'active' : ''}
                  ref={(element) => {
                    if (element) {
                      navItemRefs.current[item.href] = element
                    }
                  }}
                  onClick={(event) => {
                    event.preventDefault()
                    handleAnchorNavigation(item.href)
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}

            <span
              className="nav-indicator"
              aria-hidden="true"
              style={navIndicatorStyle}
            />
          </ul>
        </nav>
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
