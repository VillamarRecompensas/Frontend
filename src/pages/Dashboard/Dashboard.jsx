import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import './Dashboard.css'

const Dashboard = () => {
  const { user } = useAuth()

  const services = [
    { 
      icon: '🚗', 
      title: 'Transporte', 
      description: 'Servicio de transporte',
      link: '/transporte'
    },
    { 
      icon: '🛒', 
      title: 'Compras', 
      description: 'Servicio de compras',
      link: '/compras'
    },
    { 
      icon: '🛒', 
      title: 'Compras premium', 
      description: 'Servicio de compras premium',
      link: '/compras-premium',
      premium: true
    },
    { 
      icon: '🧥', 
      title: 'Tintorería a domicilio', 
      description: 'Servicio de tintorería',
      link: '/tintoreria'
    },
    { 
      icon: '💆', 
      title: 'Masajes', 
      description: 'Servicio de masajes',
      link: '/masajes',
      outlined: true
    },
    { 
      icon: '📅', 
      title: 'Reservaciones', 
      description: 'Gestión de reservaciones',
      link: '/reservaciones'
    },
    { 
      icon: '🏊', 
      title: 'Renta de equipo acuático', 
      description: 'Equipo acuático disponible',
      link: '/equipo-acuatico'
    },
    { 
      icon: '⛵', 
      title: 'Renta de barcos y yates', 
      description: 'Barcos y yates disponibles',
      link: '/barcos-yates'
    },
    { 
      icon: '⏳', 
      title: 'Más próximamente...', 
      description: 'Nuevos servicios en desarrollo',
      link: '#',
      comingSoon: true
    }
  ]

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <div className="dashboard-content">
          <div className="user-info-section">
            <div className="logo-container">
              <div className="logo">
                <div className="logo-icon">
                  <svg viewBox="0 0 100 100" className="logo-svg">
                    <rect x="10" y="20" width="80" height="5" fill="currentColor" opacity="0.8"/>
                    <rect x="10" y="30" width="80" height="5" fill="currentColor" opacity="0.6"/>
                    <rect x="10" y="40" width="80" height="5" fill="currentColor" opacity="0.4"/>
                    <rect x="10" y="50" width="80" height="5" fill="currentColor" opacity="0.6"/>
                    <rect x="10" y="60" width="80" height="5" fill="currentColor" opacity="0.8"/>
                    <rect x="10" y="70" width="80" height="5" fill="currentColor"/>
                  </svg>
                </div>
                <div className="logo-text">
                  <div className="logo-main">CASAS Y VILLAS</div>
                </div>
              </div>
            </div>
            
            <div className="welcome-section">
              <h2 className="welcome-message">¡Hola de nuevo!</h2>
              <h1 className="user-name">
                {user?.firstName && user?.lastName 
                  ? `${user.firstName} ${user.lastName}` 
                  : user?.email || 'Usuario'}
              </h1>
              <div className="divider"></div>
              <div className="points-section">
                <span className="points-label">{user?.points || 30000} puntos</span>
              </div>
              <div className="user-contact">
                <p className="contact-item">Correo electrónico</p>
                <p className="contact-item">Teléfono</p>
              </div>
              <Link to="/profile/edit" className="edit-profile-btn">
                <span className="edit-icon">✏️</span> Actualizar información
              </Link>
            </div>
          </div>
          
          <div className="services-section">
            <h2 className="services-title">Servicios</h2>
            <div className="services-grid">
              {services.map((service, index) => (
                <Link 
                  key={index} 
                  to={service.link} 
                  className={`service-card ${
                    service.comingSoon ? 'coming-soon' : 
                    service.outlined ? 'outlined' : 
                    service.premium ? 'premium' : ''
                  }`}
                >
                  <div className="service-icon">{service.icon}</div>
                  <h3 className="service-title">{service.title}</h3>
                  {service.premium && <div className="premium-badge">✓</div>}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard