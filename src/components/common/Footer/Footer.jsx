import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h1 className="brand-title">Casas y Villas</h1>
            <h3 className="brand-subtitle">Renta Vacacional Acapulco</h3>
            <div className="brand-logo">
              <img src="/images/gallery/logo-rewards.jpg" alt="Casas y Villas Logo" className="footer-logo" />
            </div>
            <p className="brand-description">Experiencia de lujo en el corazón de la ciudad</p>
          </div>
          
          <div className="footer-links-section">
            <h1 className="links-title">Enlaces Rápidos</h1>
            <ul className="quick-links">
              <li><Link to="/casa-aldila" className="footer-link">Casa Aldila</Link></li>
              <li><Link to="/villa-lontananza" className="footer-link">Villa Lontananza</Link></li>
              <li><Link to="/beneficios" className="footer-link">Beneficios</Link></li>
              <li><Link to="/puntos" className="footer-link">Sistema de Puntos</Link></li>
            </ul>
          </div>

          <div className="footer-services-section">
            <h1 className="lontananza-title">Servicios Casa Aldila</h1>
            <ul className="lontananza-list">
              <li className="lontananza-item">Servicio de Transporte</li>
              <li className="lontananza-item">Tintorería a Domicilio</li>
              <li className="lontananza-item">Servicio de Compras</li>
              <li className="lontananza-item">Servicio de Masajes</li>
              <li className="lontananza-item">Renta de Equipo Acuático</li>
              <li className="lontananza-item">Renta de Barcos y Yates</li>
            </ul>
          </div>

          <div className="footer-lontananza-section">
            <h1 className="lontananza-title">Servicios Lontananza</h1>
            <ul className="lontananza-list">
              <li className="lontananza-item">Limpieza Diaria</li>
              <li className="lontananza-item">Desayuno Continental</li>
              <li className="lontananza-item">Acceso al SPA</li>
              <li className="lontananza-item">Servicio de Concierge</li>
              <li className="lontananza-item">Club Las Brisas</li>
              <li className="lontananza-item">Seguridad 24/7</li>
              <li className="lontananza-item">Wi-Fi Incluido</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Casas y Villas. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer