import lightbulbIcon from '../assets/icons/lighbulb.svg'
import warningIcon from '../assets/icons/warning.svg'
import '../styles/Inicio.css'

export default function Inicio({ onNavigate }) {
  return (
    <section id="inicio" className="hero">
      <div className="hero-panel">
        <div className="hero-top">
          <div className="hero-copy">
            <div className="hero-copy-main">
              <h1 className="hero-title">
                LA FORMA
                <br />
                INTELIGENTE DE
                <br />
                GESTIONAR TU NEGOCIO.
              </h1>
              <p className="hero-subtitle">
                Kosmos reúne inventario, ventas y finanzas en una sola plataforma, transformando tus datos en información clara y útil con inteligencia artificial.
              </p>
            </div>

            <div className="hero-copy-footer">
              <h2>Empieza a tomar decisiones con claridad.</h2>
              <p>Descubre cómo Kosmos puede ayudarte a optimizar tu negocio.</p>

              <div className="hero-actions">
                <a
                  href="#producto"
                  className="cta"
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate?.('#producto')
                  }}
                >
                  <span className="cta-label">Ver producto</span>
                </a>
                <a
                  href="#sobre-ia"
                  className="cta"
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate?.('#sobre-ia')
                  }}
                >
                  <span className="cta-label">Conocer Lyra</span>
                </a>
                <a
                  href="#precios"
                  className="cta"
                  onClick={(event) => {
                    event.preventDefault()
                    onNavigate?.('#precios')
                  }}
                >
                  <span className="cta-label">Ver precios</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-highlights">
            <article className="hero-block hero-block-combined">
              <h2 className="hero-highlights-title">¿Te cuesta entender cómo va tu negocio?</h2>

              <div className="hero-block-section hero-block-section-problem">
                <div className="hero-block-row">
                  <img
                    className="hero-block-icon"
                    src={warningIcon}
                    alt="Icono de problema"
                  />

                  <div className="hero-block-text">
                    <h2>Problema</h2>
                    <p>
                      Muchos negocios en Nicaragua usan procesos manuales o herramientas básicas, lo que limita la claridad financiera, el control de inventario y la toma de decisiones. Además, muchas soluciones son costosas y difíciles de usar.
                    </p>
                  </div>
                </div>
              </div>

              <div className="hero-block-section hero-block-section-solution">
                <div className="hero-block-row">
                  <img
                    className="hero-block-icon"
                    src={lightbulbIcon}
                    alt="Icono de solución"
                  />

                  <div className="hero-block-text">
                    <h2>Solución</h2>
                    <p>
                      Kosmos centraliza tu negocio en una plataforma simple y accesible, permitiéndote entender tus datos, controlar operaciones y tomar mejores decisiones sin complicaciones.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}