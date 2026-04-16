import '../styles/Equipo.css'

export default function Equipo() {
  return (
    <section id="equipo" className="equipo-section">
      <div className="equipo-shell">
        <header className="equipo-header">
          <h2>KOSMIC TEAM</h2>
          <p>
            Somos un equipo multidisciplinario apasionado por la tecnología y la innovación, enfocado en crear soluciones accesibles que ayuden a los negocios a entender su información y tomar mejores decisiones.
          </p>
        </header>

        <div className="equipo-grid">
          <section className="equipo-group">
            <h3>Desarrolladores</h3>

            <div className="equipo-list">
              <article className="equipo-member">
                <div className="equipo-avatar" aria-hidden="true" />
                <div className="equipo-member-copy">
                  <h4>Thelma Montenegro</h4>
                  <p>Frontend · Diseño Digital &amp; UI · Directora del Proyecto</p>
                  <a href="#" className="equipo-link">LinkedIn</a>
                </div>
              </article>

              <article className="equipo-member">
                <div className="equipo-avatar" aria-hidden="true" />
                <div className="equipo-member-copy">
                  <h4>Alexa Hawkins</h4>
                  <p>Backend · Integración de IA · Coordinadora del Proyecto</p>
                  <a href="#" className="equipo-link">LinkedIn</a>
                </div>
              </article>

              <article className="equipo-member">
                <div className="equipo-avatar" aria-hidden="true" />
                <div className="equipo-member-copy">
                  <h4>Cristhian Medal</h4>
                  <p>Backend · Arquitectura de Sistemas · Diseño de Base de Datos</p>
                  <a href="#" className="equipo-link">LinkedIn</a>
                </div>
              </article>

              <article className="equipo-member">
                <div className="equipo-avatar" aria-hidden="true" />
                <div className="equipo-member-copy">
                  <h4>Elisa Granizo</h4>
                  <p>Frontend · Diseño Digital &amp; UI · Branding</p>
                  <a href="#" className="equipo-link">LinkedIn</a>
                </div>
              </article>
            </div>
          </section>

          <section className="equipo-group">
            <h3>Negocio y Estrategia</h3>

            <div className="equipo-list">
              <article className="equipo-member">
                <div className="equipo-avatar" aria-hidden="true" />
                <div className="equipo-member-copy">
                  <h4>Mariángeles Pizzi</h4>
                  <p>Planificación Financiera y Operacional</p>
                  <a href="#" className="equipo-link">LinkedIn</a>
                </div>
              </article>

              <article className="equipo-member">
                <div className="equipo-avatar" aria-hidden="true" />
                <div className="equipo-member-copy">
                  <h4>Mitchell Pérez</h4>
                  <p>Estrategia de Marketing y Ventas</p>
                  <a href="#" className="equipo-link">LinkedIn</a>
                </div>
              </article>

              <article className="equipo-member">
                <div className="equipo-avatar" aria-hidden="true" />
                <div className="equipo-member-copy">
                  <h4>Pablo García</h4>
                  <p>Desarrollo Ejecutivo · Gestión del Servicio</p>
                  <a href="#" className="equipo-link">LinkedIn</a>
                </div>
              </article>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}