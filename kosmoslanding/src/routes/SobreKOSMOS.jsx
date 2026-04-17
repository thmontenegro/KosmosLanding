import { useRef, useState } from 'react'
import lyraConstellationImage from '../assets/images/LyraConstelacion.png'
import '../styles/SobreKOSMOS.css'

export default function SobreKOSMOS() {
  const lyraVisualRef = useRef(null)
  const [isLyraGlowVisible, setIsLyraGlowVisible] = useState(false)

  const updateLyraGlowPosition = (event) => {
    const visualElement = lyraVisualRef.current

    if (!visualElement) {
      return
    }

    const bounds = event.currentTarget.getBoundingClientRect()
    // support PointerEvent and TouchEvent
    const clientX = event.clientX ?? (event.touches && event.touches[0] && event.touches[0].clientX)
    const clientY = event.clientY ?? (event.touches && event.touches[0] && event.touches[0].clientY)
    if (clientX == null || clientY == null) return
    const pointerX = ((clientX - bounds.left) / bounds.width) * 100
    const pointerY = ((clientY - bounds.top) / bounds.height) * 100
    const secondaryX = Math.min(100, Math.max(0, pointerX + 12))
    const secondaryY = Math.min(100, Math.max(0, pointerY + 10))

    visualElement.style.setProperty('--glow-x', `${pointerX}%`)
    visualElement.style.setProperty('--glow-y', `${pointerY}%`)
    visualElement.style.setProperty('--glow-x-secondary', `${secondaryX}%`)
    visualElement.style.setProperty('--glow-y-secondary', `${secondaryY}%`)
  }

  const handleLyraPointerEnter = (event) => {
    updateLyraGlowPosition(event)
    setIsLyraGlowVisible(true)
  }

  const handleLyraPointerLeave = () => {
    const visualElement = lyraVisualRef.current

    setIsLyraGlowVisible(false)

    if (!visualElement) {
      return
    }

    visualElement.style.setProperty('--glow-x', '34%')
    visualElement.style.setProperty('--glow-y', '28%')
    visualElement.style.setProperty('--glow-x-secondary', '72%')
    visualElement.style.setProperty('--glow-y-secondary', '70%')
  }

  const handleLyraTouchStart = (event) => {
    // stop if no touch
    if (!event.touches || !event.touches[0]) return
    updateLyraGlowPosition(event)
    setIsLyraGlowVisible(true)
  }

  const handleLyraTouchMove = (event) => {
    if (!event.touches || !event.touches[0]) return
    updateLyraGlowPosition(event)
  }

  const handleLyraTouchEnd = () => {
    handleLyraPointerLeave()
  }

  return (
    <section id="sobre-kosmos" className="sobre-kosmos-section">
      <div className="sobre-kosmos-shell">
        <header className="sobre-kosmos-header">
          <h2>SOBRE KOSMOS</h2>
          <p>
            Kosmos nace como una solución a la necesidad de muchas pequeñas y medianas empresas de entender y organizar mejor su información. Está inspirado en el griego antiguo, reflejando tanto la filosofía como la funcionalidad del sistema. La palabra Kosmos (κόσμος) significa orden, arreglo o armonía, conceptos que se alinean directamente con el objetivo de la plataforma: transformar datos dispersos en un sistema estructurado, claro y confiable. Desde inventario y ventas hasta flujo de caja y gestión de proveedores, Kosmos busca dar orden al negocio para facilitar mejores decisiones. A través de una experiencia simple, visual y accesible, la plataforma convierte procesos complejos en información útil para el crecimiento sostenible de cada negocio.
          </p>
        </header>

        <div className="sobre-kosmos-content">
          <div className="sobre-kosmos-acronym-list">
            <p><strong>K</strong>nowledge</p>
            <p><strong>O</strong>rganization</p>
            <p><strong>S</strong>uccess</p>
            <p><strong>M</strong>anagement</p>
            <p><strong>O</strong>ptimization</p>
            <p><strong>S</strong>mart</p>
          </div>

          <div className="sobre-kosmos-acronym-details">
            <p className="sobre-kosmos-acronym-copy">
              Por sus siglas en inglés: Conocimiento, Organización, Éxito, Manejo, Optimización e Inteligencia, representando los pilares de la plataforma y su enfoque en transformar datos en información clara y útil para el crecimiento del negocio.
            </p>

            <p className="sobre-kosmos-quote">“Del caos al orden, del orden a la acción.”</p>
          </div>
        </div>

        <div className="sobre-lyra-origin">
          <div className="sobre-lyra-copy">
            <h3>El Origen de Lyra</h3>
            <p>
              Lyra surge como el asistente inteligente dentro de Kosmos, creado para facilitar la interacción con la plataforma y ayudar a los usuarios a comprender mejor la información de su negocio. Su nombre fue elegido por ser corto, claro y fácil de recordar, pero también por su significado: Lyra es una constelación, lo que conecta con el concepto cósmico de Kosmos y refuerza la idea de un sistema guiado por datos e inteligencia.
            </p>
            <p>
              Dentro del ecosistema de Kosmos, Lyra también se presenta como una representación cercana del sistema: una pequeña mascota, un gato galáctico que simboliza la guía, la intuición y la compañía dentro del proceso de toma de decisiones, manteniendo siempre un enfoque sutil y profesional.
            </p>
            <p>
              Además, Lyra representa el concepto Learn Your Reality, Advance, funcionando como un llamado a comprender la realidad del negocio y utilizar ese conocimiento para avanzar con decisiones más inteligentes, estratégicas y orientadas al crecimiento.
            </p>
          </div>

          <div
            ref={lyraVisualRef}
            className={`sobre-lyra-visual${isLyraGlowVisible ? ' is-hovered' : ''}`}
            onTouchStart={handleLyraTouchStart}
            onTouchMove={handleLyraTouchMove}
            onTouchEnd={handleLyraTouchEnd}
          >
            <img
              className="sobre-lyra-image"
              src={lyraConstellationImage}
              alt="Constelación Lyra"
              onPointerEnter={handleLyraPointerEnter}
              onPointerMove={updateLyraGlowPosition}
              onPointerLeave={handleLyraPointerLeave}
            />
            <p className="sobre-lyra-caption">Constelación de Lyra</p>
          </div>
        </div>
      </div>
    </section>
  )
}