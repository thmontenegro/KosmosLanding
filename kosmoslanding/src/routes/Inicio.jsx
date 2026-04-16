import lightbulbIcon from '../assets/icons/lighbulb.svg'
import warningIcon from '../assets/icons/warning.svg'
import '../styles/Inicio.css'

export default function Inicio() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-panel">
        <div className="hero-top">
          <div className="hero-copy">
            <div className="hero-copy-main">
              <h1 className="hero-title">LA FORMA INTELIGENTE DE GESTIONAR TU NEGOCIO.</h1>
              <p className="hero-subtitle">
                Kosmos reúne inventario, ventas y finanzas en una sola plataforma, transformando tus datos en información clara y útil con inteligencia artificial.
              </p>
            </div>

            <div className="hero-copy-footer">
              <h2>Empieza a tomar decisiones con claridad.</h2>
              <p>Descubre cómo Kosmos puede ayudarte a optimizar tu negocio.</p>

              <div className="hero-actions">
                <a href="#producto" className="cta"><span className="cta-label">Ver producto</span></a>
                <a href="#sobre-ia" className="cta"><span className="cta-label">Conocer Lyra</span></a>
                <a href="#precios" className="cta"><span className="cta-label">Ver precios</span></a>
              </div>
            </div>
          </div>

          <div className="hero-highlights">
            <article className="hero-block">
              <img
                className="hero-block-icon"
                src={warningIcon}
                alt="Icono de problema"
              />
              <h2>Problema</h2>
              <p>
                Muchos negocios gestionan su información con hojas de cálculo o procesos manuales, lo que dificulta tener claridad financiera, controlar inventarios y tomar decisiones. Además, muchas soluciones disponibles son complejas, costosas y poco accesibles para quienes están comenzando.
                </p>
            </article>

            <article className="hero-block">
              <img
                className="hero-block-icon"
                src={lightbulbIcon}
                alt="Icono de solución"
              />
              <h2>Solución</h2>
              <p>
                Kosmos centraliza inventario, ventas y finanzas en una sola plataforma simple y accesible. Permite comprender la información del negocio con claridad, controlar operaciones y tomar decisiones inteligentes sin depender de sistemas complejos o costosos.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}