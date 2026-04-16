import '../styles/Producto.css'
import financeIcon from '../assets/icons/finance.svg'
import inventoryIcon from '../assets/icons/inventory.svg'
import ventasIcon from '../assets/icons/ventas.svg'
import lyraImage from '../assets/images/Lyra.png'

export default function Producto() {
  return (
    <section id="producto" className="producto-section">
      <div className="producto-shell">
        <header className="producto-header">
          <h2>PRODUCTO</h2>
          <p>
            Kosmos reúne las herramientas esenciales para controlar, entender y mejorar tu negocio desde un solo lugar.
          </p>
        </header>

        <div className="producto-features-heading">
          <h3>Funcionalidades Principales</h3>
        </div>

        <div className="producto-grid">
          <article className="producto-card">
            <img className="producto-card-icon producto-card-icon-svg" src={inventoryIcon} alt="Inventario" />
            <h4>Gestión de Inventario</h4>
            <p>
              Controla tus productos en tiempo real, evita pérdidas y mantén niveles óptimos de stock sin complicaciones.
            </p>
          </article>

          <article className="producto-card">
            <img className="producto-card-icon producto-card-icon-svg" src={ventasIcon} alt="Ventas" />
            <h4>Gestión de Ventas</h4>
            <p>
              Registra, visualiza y analiza tus ventas para entender el rendimiento de tu negocio y tomar mejores decisiones.
            </p>
          </article>

          <article className="producto-card">
            <img className="producto-card-icon producto-card-icon-svg" src={financeIcon} alt="Control financiero" />
            <h4>Control Financiero</h4>
            <p>
              Accede a información clara sobre ingresos, gastos y ganancias sin depender de procesos manuales o complejos.
            </p>
          </article>

          <article className="producto-card">
            <img className="producto-card-icon producto-card-icon-lyra" src={lyraImage} alt="Lyra" />
            <h4>Lyra, tu asistente inteligente</h4>
            <p>
              Recibe recomendaciones, responde preguntas y obtén análisis en tiempo real para mejorar el rendimiento de tu negocio.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}