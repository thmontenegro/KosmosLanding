import { useState } from 'react'
import '../styles/Producto.css'
import financeIcon from '../assets/icons/finance.svg?raw'
import inventoryIcon from '../assets/icons/inventory.svg?raw'
import ventasIcon from '../assets/icons/ventas.svg?raw'
import lyraImage from '../assets/images/Lyra.png'
import lyraDM from '../assets/icons/lyraDM.svg'
import useTheme from '../hooks/useTheme'

export default function Producto() {
  const [openItem, setOpenItem] = useState(null)
  const [theme] = useTheme()

  const accordionItems = [
    {
      id: 'requisitos',
      title: 'Requisitos para Comenzar',
      content:
        'Para registrarte en Kosmos, tu negocio debe estar formalmente constituido, inscrito en la Dirección General de Ingresos (DGI) y contar con un número RUC válido. Esto nos permite garantizar un entorno confiable y enfocado en negocios reales.',
    },
    {
      id: 'seguridad',
      title: 'Seguridad de la Información',
      content:
        'Los datos de tu negocio están protegidos y almacenados de forma segura. Kosmos no utiliza tu información para entrenar modelos de inteligencia artificial ni compartirla con terceros. Toda la información es privada y está destinada exclusivamente para el uso del propietario del negocio.',
    },
    {
      id: 'proveedores',
      title: 'Gestión de Proveedores',
      content:
        'Kosmos permite registrar y gestionar la información de tus proveedores dentro de la plataforma. Facilitando las relaciones comerciales.',
    },
    {
      id: 'equipo',
      title: 'Gestión de Equipo',
      content:
        'Kosmos te permite añadir miembros de tu equipo (staff) y asignarles acceso dentro de la plataforma. Esto facilita la gestión de operaciones diarias y el seguimiento del rendimiento de cada usuario.',
    },
    {
      id: 'acceso',
      title: 'Acceso a la Plataforma',
      content:
        'Puedes acceder a Kosmos desde cualquier dispositivo con conexión a internet. No requiere instalaciones complejas, lo que facilita su uso en cualquier momento y lugar.',
    },
    {
      id: 'facil',
      title: 'Fácil de Usar',
      content:
        'La plataforma está diseñada para ser intuitiva y accesible, permitiendo que cualquier usuario pueda gestionar su negocio sin necesidad de conocimientos técnicos.',
    },
  ]

  return (
    <section id="producto" className="producto-section">
      <div className="producto-shell">
        <header className="producto-header">
          <h2>PRODUCTO</h2>
          <p>
            Kosmos reúne las herramientas esenciales para controlar, entender y mejorar tu negocio desde un solo lugar.
          </p>
        </header>

        <div className="producto-main-layout">
          <div className="producto-features-block">
            <div className="producto-features-heading">
              <h3>Funcionalidades Principales</h3>
            </div>

            <div className="producto-grid">
              <article className="producto-card">
                <span className="producto-card-icon producto-card-icon-svg" aria-hidden="true" dangerouslySetInnerHTML={{ __html: inventoryIcon }} />
                <h4>Gestión de Inventario</h4>
                <p>
                  Controla tus productos en tiempo real, evita pérdidas y mantén niveles óptimos de stock sin complicaciones.
                </p>
              </article>

              <article className="producto-card">
                <span className="producto-card-icon producto-card-icon-svg" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ventasIcon }} />
                <h4>Gestión de Ventas</h4>
                <p>
                  Registra, visualiza y analiza tus ventas para entender el rendimiento de tu negocio y tomar mejores decisiones.
                </p>
              </article>

              <article className="producto-card">
                <span className="producto-card-icon producto-card-icon-svg" aria-hidden="true" dangerouslySetInnerHTML={{ __html: financeIcon }} />
                <h4>Control Financiero</h4>
                <p>
                  Accede a información clara sobre ingresos, gastos y ganancias sin depender de procesos manuales o complejos.
                </p>
              </article>

              <article className="producto-card">
                <img
                  className="producto-card-icon producto-card-icon-lyra"
                  src={theme === 'dark' ? lyraDM : lyraImage}
                  alt="Lyra"
                  onError={(e) => {
                    // fallback to PNG if dark SVG asset is missing or invalid
                    if (e.currentTarget.src && e.currentTarget.src.endsWith('lyraDM.svg')) {
                      e.currentTarget.src = lyraImage
                    }
                  }}
                />
                <h4>Lyra, tu asistente inteligente</h4>
                <p>
                  Recibe recomendaciones, responde preguntas y obtén análisis en tiempo real para mejorar el rendimiento de tu negocio.
                </p>
              </article>
            </div>
          </div>

          <div className="producto-accordion-block">
            <div className="producto-accordion-heading">
              <h3>Aspectos Importantes</h3>
            </div>

            <div className="producto-accordion-list">
              {accordionItems.map((item) => {
                const isOpen = openItem === item.id

                return (
                  <div
                    key={item.id}
                    className={`producto-accordion-item${isOpen ? ' is-open' : ''}`}
                    onClick={() => setOpenItem((current) => (current === item.id ? null : item.id))}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setOpenItem((current) => (current === item.id ? null : item.id))
                      }
                    }}
                  >
                    <button
                      type="button"
                      className="producto-accordion-trigger"
                      aria-expanded={isOpen}
                      onClick={(e) => {
                        e.stopPropagation()
                        setOpenItem((current) => (current === item.id ? null : item.id))
                      }}
                    >
                      <span>{item.title}</span>
                    </button>

                    <div className="producto-accordion-content">
                      <p>{item.content}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}