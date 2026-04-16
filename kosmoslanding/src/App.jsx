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
  const [activeHash, setActiveHash] = useState(window.location.hash || '#inicio')

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash || '#inicio')
    }

    window.addEventListener('hashchange', handleHashChange)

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
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <Inicio />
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
