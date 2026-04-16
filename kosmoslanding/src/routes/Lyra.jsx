import { useEffect, useRef } from 'react'
import '../styles/Lyra.css'
import kosmosBullet from '../assets/icons/KosmosBullet.svg'
import lyraFloatingVideo from '../assets/videos/LyraFlotando.mp4'

export default function Lyra() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    let isSectionVisible = false
    let completedLoops = 0

    if (!section || !video) {
      return undefined
    }

    const pauseVideo = () => {
      video.pause()
    }

    const resetPlaybackSession = () => {
      completedLoops = 0
      video.currentTime = 0
    }

    const isSessionComplete = () => completedLoops >= 4

    const restartClipIfNeeded = () => {
      completedLoops += 1

      if (!isSectionVisible || document.hidden || isSessionComplete()) {
        pauseVideo()
        return
      }

      video.currentTime = 0
      tryPlay()
    }

    const tryPlay = () => {
      if (!isSectionVisible || document.hidden) {
        return
      }

      if (isSessionComplete()) {
        return
      }

      const playback = video.play()

      if (playback && typeof playback.catch === 'function') {
        playback.catch(() => {})
      }
    }

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        tryPlay()
      } else {
        pauseVideo()
      }
    }

    const handleWindowFocus = () => {
      tryPlay()
    }

    const handlePageShow = () => {
      tryPlay()
    }

    const handleScroll = () => {
      if (isSessionComplete()) {
        resetPlaybackSession()
        tryPlay()
      }
    }

    const handleInteraction = () => {
      if (isSessionComplete()) {
        resetPlaybackSession()
      }

      tryPlay()
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isSectionVisible = entry.isIntersecting && entry.intersectionRatio > 0.35

        if (isSectionVisible) {
          tryPlay()
        } else {
          pauseVideo()
        }
      },
      {
        threshold: [0.35, 0.6],
      },
    )

    video.muted = true
    video.defaultMuted = true
    video.playsInline = true

    observer.observe(section)

    video.addEventListener('loadeddata', tryPlay)
    video.addEventListener('canplay', tryPlay)
    video.addEventListener('ended', restartClipIfNeeded)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('focus', handleWindowFocus)
    window.addEventListener('pageshow', handlePageShow)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('pointerdown', handleInteraction)
    window.addEventListener('keydown', handleInteraction)
    window.addEventListener('touchstart', handleInteraction, { passive: true })

    return () => {
      observer.disconnect()
      video.removeEventListener('loadeddata', tryPlay)
      video.removeEventListener('canplay', tryPlay)
      video.removeEventListener('ended', restartClipIfNeeded)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('focus', handleWindowFocus)
      window.removeEventListener('pageshow', handlePageShow)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('pointerdown', handleInteraction)
      window.removeEventListener('keydown', handleInteraction)
      window.removeEventListener('touchstart', handleInteraction)
    }
  }, [])

  return (
    <section id="sobre-ia" className="lyra-section" ref={sectionRef}>
      <div className="lyra-shell">
        <h2>LYRA</h2>
        <h3>Lead Your Reality, Advance.</h3>
        <p>
          Lyra es tu asistente inteligente dentro de Kosmos.
          Más que una herramienta, es quien transforma tus datos en claridad. Inspirada en Lead Your Reality, Advance, Lyra te guía para entender tu negocio y avanzar con confianza.
        </p>

        <div className="lyra-content-grid">
          <div className="lyra-video-wrap">
            <video
              ref={videoRef}
              className="lyra-video"
              src={lyraFloatingVideo}
              autoPlay
              muted
              playsInline
              preload="auto"
              controls={false}
              disablePictureInPicture
              controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
              tabIndex={-1}
              aria-label="Animación de Lyra"
            />
          </div>

          <div className="lyra-capabilities-block">
            <h4>¿Qué puede hacer Lyra?</h4>
            <ul className="lyra-capabilities" aria-label="Capacidades de Lyra">
              <li>
                <img src={kosmosBullet} alt="" aria-hidden="true" className="lyra-bullet-icon" />
                <span>Analiza tu negocio automáticamente y muestra insights clave</span>
              </li>
              <li>
                <img src={kosmosBullet} alt="" aria-hidden="true" className="lyra-bullet-icon" />
                <span>Genera recomendaciones en tiempo real para mejorar decisiones</span>
              </li>
              <li>
                <img src={kosmosBullet} alt="" aria-hidden="true" className="lyra-bullet-icon" />
                <span>Detecta patrones y tendencias en ventas, inventario y rendimiento</span>
              </li>
              <li>
                <img src={kosmosBullet} alt="" aria-hidden="true" className="lyra-bullet-icon" />
                <span>Monitorea el desempeño del equipo y actividades diarias</span>
              </li>
              <li>
                <img src={kosmosBullet} alt="" aria-hidden="true" className="lyra-bullet-icon" />
                <span>Te alerta sobre situaciones importantes (bajo stock, cambios en ventas, etc.)</span>
              </li>
              <li>
                <img src={kosmosBullet} alt="" aria-hidden="true" className="lyra-bullet-icon" />
                <span>Responde preguntas sobre tu negocio a través de un chat inteligente.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
