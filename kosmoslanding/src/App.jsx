import { useEffect, useState } from 'react'
import Equipo from './routes/Equipo'
import Inicio from './routes/Inicio'
import Precios from './routes/Precios'
import Producto from './routes/Producto'
import Lyra from './routes/Lyra'
import SobreKOSMOS from './routes/SobreKOSMOS'
import kosmosLogo from './assets/icons/Kosmos Logo.svg'
import './App.css'

function App() {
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

  const navItems = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#producto', label: 'Producto' },
    { href: '#sobre-ia', label: 'Lyra' },
    { href: '#precios', label: 'Precios' },
    { href: '#equipo', label: 'Equipo' },
    { href: '#sobre-kosmos', label: 'Sobre KOSMOS' },
  ]

  return (
    <>
      <header className="topbar">
        <div className="brand">
          <img src={kosmosLogo} alt="KOSMOS" className="brand-logo" />
        </div>
        <nav aria-label="Main navigation">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.href}>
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
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <Inicio onNavigate={handleAnchorNavigation} />
        <Producto />
        <Lyra />
        <Precios />
        <Equipo />
        <SobreKOSMOS />
      </main>

      <footer className="footer">
        <small>© {new Date().getFullYear()} KOSMOS</small>
      </footer>
    </>
  )
}

export default App
