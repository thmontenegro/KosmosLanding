import kosmosBulletIcon from '../assets/icons/KosmosBullet.svg'
import '../styles/Precios.css'

export default function Precios() {
  return (
    <section id="precios" className="precios-section">
      <div className="precios-shell">
        <header className="precios-header">
          <h2>PRECIOS</h2>
          <p>
            Un solo plan diseñado para pequeñas y medianas empresas que buscan claridad, control y mejores decisiones sin complicaciones.
          </p>
        </header>

        <div className="precios-layout">
          <article className="precio-card">
            <h3>Plan Kosmos</h3>
            <div className="precio-amount-block">
              <p className="precio-amount">$12</p>
              <p className="precio-period">Por Usuario al Mes</p>
            </div>
            <div className="precio-includes">
              <p className="precio-includes-title">Incluye:</p>
              <ul className="precio-includes-list">
                <li>
                  <img
                    className="precio-bullet-icon"
                    src={kosmosBulletIcon}
                    alt=""
                    aria-hidden="true"
                  />
                  <span>Inventario, ventas y finanzas</span>
                </li>
                <li>
                  <img
                    className="precio-bullet-icon"
                    src={kosmosBulletIcon}
                    alt=""
                    aria-hidden="true"
                  />
                  <span>Asistente inteligente Lyra</span>
                </li>
                <li>
                  <img
                    className="precio-bullet-icon"
                    src={kosmosBulletIcon}
                    alt=""
                    aria-hidden="true"
                  />
                  <span>Análisis en tiempo real</span>
                </li>
              </ul>
            </div>
            <p className="precio-trial">Prueba Gratis para Nuevos Usuarios</p>
          </article>

          <div className="precios-copy">
            <div className="precios-copy-block">
              <h3>Accesible y sin complicaciones</h3>
              <p>
                Kosmos utiliza un modelo de suscripción simple que facilita el acceso a herramientas avanzadas sin costos elevados ni configuraciones complejas. Nuestro objetivo es que cualquier negocio pueda comenzar a utilizar la plataforma de forma rápida y sin barreras.
              </p>
            </div>

            <div className="precios-copy-block">
              <h3>Diseñado para crecer contigo</h3>
              <p>
                Pensado como una solución accesible y escalable, Kosmos permite iniciar con una inversión mínima mientras obtienes herramientas que mejoran el control y la toma de decisiones desde el primer día.
              </p>
            </div>

            <div className="precios-copy-block">
              <h3>En constante evolución</h3>
              <p>
                Kosmos se encuentra en una etapa inicial como producto mínimo viable (MVP), enfocado en validar su funcionalidad y aportar valor real a los primeros usuarios mientras continúa evolucionando.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}