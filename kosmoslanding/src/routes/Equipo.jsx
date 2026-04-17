import alexaPhoto from '../assets/images/alexa.jpg'
import cristhianPhoto from '../assets/images/cristhian.png'
import elisaPhoto from '../assets/images/elisa.png'
import mariangelesPhoto from '../assets/images/mariangeles.jpg'
import mitchellPhoto from '../assets/images/mitchell.jpg'
import pabloPhoto from '../assets/images/pablo.jpg'
import thelmaPhoto from '../assets/images/thelma.png'
import linkedinIcon from '../assets/icons/LinkedinIcon.svg?raw'
import mailIcon from '../assets/icons/mailIcon.svg?raw'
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
                <img
                  className="equipo-avatar equipo-avatar-photo"
                  src={thelmaPhoto}
                  alt="Thelma Montenegro"
                />
                <div className="equipo-member-copy">
                  <h4>Thelma Montenegro</h4>
                  <p>Frontend · Diseño Digital &amp; UI · Directora del Proyecto</p>
                  <div className="equipo-contact-links">
                    <a
                      href="https://www.linkedin.com/in/thelma-montenegro-7a4172269/"
                      className="equipo-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: linkedinIcon }} />
                      <span>linkedin.com/in/thelma-montenegro</span>
                    </a>
                    <div className="equipo-link equipo-mail-link">
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mailIcon }} />
                      <span>thelmaamontenegro@gmail.com</span>
                    </div>
                  </div>
                </div>
              </article>

              <article className="equipo-member">
                <img
                  className="equipo-avatar equipo-avatar-photo"
                  src={alexaPhoto}
                  alt="Alexa Hawkins"
                />
                <div className="equipo-member-copy">
                  <h4>Alexa Hawkins</h4>
                  <p>Backend · Integración de IA · Coordinadora del Proyecto</p>
                  <div className="equipo-contact-links">
                    <a
                      href="https://linkedin.com/in/alexa-hawkins"
                      className="equipo-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: linkedinIcon }} />
                      <span>linkedin.com/in/alexa-hawkins</span>
                    </a>
                    <div className="equipo-link equipo-mail-link">
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mailIcon }} />
                      <span>halexamarim@gmail.com</span>
                    </div>
                  </div>
                </div>
              </article>

              <article className="equipo-member">
                <img
                  className="equipo-avatar equipo-avatar-photo equipo-avatar-photo-cristhian"
                  src={cristhianPhoto}
                  alt="Cristhian Medal"
                />
                <div className="equipo-member-copy">
                  <h4>Cristhian Medal</h4>
                  <p>Backend · Arquitectura de Sistemas · Diseño de Base de Datos</p>
                  <div className="equipo-contact-links">
                    <a
                      href="https://www.linkedin.com/in/cristhian-medal/"
                      className="equipo-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: linkedinIcon }} />
                      <span>linkedin.com/in/cristhian-medal</span>
                    </a>
                    <div className="equipo-link equipo-mail-link">
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mailIcon }} />
                      <span>crist.medal@gmail.com</span>
                    </div>
                  </div>
                </div>
              </article>

              <article className="equipo-member">
                <img
                  className="equipo-avatar equipo-avatar-photo equipo-avatar-photo-elisa"
                  src={elisaPhoto}
                  alt="Elisa Granizo"
                />
                <div className="equipo-member-copy">
                  <h4>Elisa Granizo</h4>
                  <p>Frontend · Diseño Digital &amp; UI · Branding</p>
                  <div className="equipo-contact-links">
                    <a
                      href="https://www.linkedin.com/in/elisa-granizo-24480b289/"
                      className="equipo-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: linkedinIcon }} />
                      <span>linkedin.com/in/elisa-granizo</span>
                    </a>
                    <div className="equipo-link equipo-mail-link">
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mailIcon }} />
                      <span>elisagranizog@gmail.com</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section className="equipo-group">
            <h3>Negocio y Estrategia</h3>

            <div className="equipo-list">
              <article className="equipo-member">
                <img
                  className="equipo-avatar equipo-avatar-photo"
                  src={mariangelesPhoto}
                  alt="Mariángeles Pizzi"
                />
                <div className="equipo-member-copy">
                  <h4>Mariángeles Pizzi</h4>
                  <p>Planificación Financiera y Operacional</p>
                  <div className="equipo-contact-links">
                    <a
                      href="https://www.linkedin.com/in/mariangelespizzi/"
                      className="equipo-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: linkedinIcon }} />
                      <span>linkedin.com/in/mariangelespizzi</span>
                    </a>
                    <div className="equipo-link equipo-mail-link">
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mailIcon }} />
                      <span>mariangelespizzi07@gmail.com</span>
                    </div>
                  </div>
                </div>
              </article>

              <article className="equipo-member">
                <img
                  className="equipo-avatar equipo-avatar-photo"
                  src={mitchellPhoto}
                  alt="Mitchell Pérez"
                />
                <div className="equipo-member-copy">
                  <h4>Mitchell Pérez</h4>
                  <p>Estrategia de Marketing y Ventas</p>
                  <div className="equipo-contact-links">
                    <a
                      href="https://www.linkedin.com/in/mitchellph/"
                      className="equipo-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: linkedinIcon }} />
                      <span>linkedin.com/in/mitchellph</span>
                    </a>
                    <div className="equipo-link equipo-mail-link">
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mailIcon }} />
                      <span>michialex6@gmail.com</span>
                    </div>
                  </div>
                </div>
              </article>

              <article className="equipo-member">
                <img
                  className="equipo-avatar equipo-avatar-photo"
                  src={pabloPhoto}
                  alt="Pablo García"
                />
                <div className="equipo-member-copy">
                  <h4>Pablo García</h4>
                  <p>Desarrollo Ejecutivo · Gestión del Servicio</p>
                  <div className="equipo-contact-links">
                    <a
                      href="https://www.linkedin.com/in/pablo-garc%C3%ADa-171749297/"
                      className="equipo-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: linkedinIcon }} />
                      <span>linkedin.com/in/pablo-garcia</span>
                    </a>
                    <div className="equipo-link equipo-mail-link">
                      <span className="equipo-contact-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mailIcon }} />
                      <span>pablocesargp2005@gmail.com</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}