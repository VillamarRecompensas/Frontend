import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { authService } from '../../services/authService'
import './Dashboard.css'

const Dashboard = () => {
  const { user, updateUser } = useAuth()
  
  // Asegurar que el usuario tenga firstName si falta
  useEffect(() => {
    if (user && (!user.firstName || !user.lastName)) {
      // Si no tiene nombre, intentar extraerlo del email o usar valores por defecto
      const defaultFirstName = user.firstName || 'Usuario'
      const defaultLastName = user.lastName || 'Demo'
      
      const updatedUser = {
        ...user,
        firstName: defaultFirstName,
        lastName: defaultLastName
      }
      
      authService.updateProfile(updatedUser).then(() => {
        updateUser(updatedUser)
      })
    }
  }, [user, updateUser])
  const [showCouponModal, setShowCouponModal] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [couponMessage, setCouponMessage] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false)

  // Sistema de cupones
  const coupons = {
    'WELCOME20': {
      points: 75,
      discount: 20,
      type: 'welcome',
      description: '20% de descuento en gastos de reserva'
    },
    'SUMMER15': {
      points: 75,
      discount: 15,
      type: 'seasonal',
      description: '15% de descuento (solo verano)'
    },
    'LOYALTY25': {
      points: 75,
      discount: 25,
      type: 'loyalty',
      description: '25% de descuento (requiere 5000+ puntos)',
      requirement: 5000
    },
    'WEEKEND10': {
      points: 75,
      discount: 10,
      type: 'weekend',
      description: '10% de descuento (estancias viernes-domingo)'
    }
  }

  const validateCoupon = (code) => {
    const coupon = coupons[code.toUpperCase()]
    if (!coupon) {
      return { valid: false, message: 'Cupón no válido' }
    }

    // Verificar si ya fue usado
    const usedCoupons = user?.usedCoupons || []
    if (usedCoupons.includes(code.toUpperCase())) {
      return { valid: false, message: 'Este cupón ya ha sido utilizado' }
    }

    // Verificar requisitos específicos
    if (coupon.type === 'loyalty' && user?.points < coupon.requirement) {
      return { valid: false, message: `Requiere al menos ${coupon.requirement} puntos` }
    }

    if (coupon.type === 'seasonal') {
      const currentMonth = new Date().getMonth()
      const isSummer = currentMonth >= 5 && currentMonth <= 7 // Jun-Ago
      if (!isSummer) {
        return { valid: false, message: 'Este cupón solo es válido en verano' }
      }
    }

    return { valid: true, coupon }
  }

  const handleCouponRedeem = async () => {
    if (!couponCode.trim()) {
      setCouponMessage('Por favor ingresa un código de cupón')
      return
    }

    setIsProcessing(true)
    setCouponMessage('')

    const validation = validateCoupon(couponCode)
    if (!validation.valid) {
      setCouponMessage(validation.message)
      setIsProcessing(false)
      return
    }

    try {
      // Actualizar usuario con puntos y cupón usado
      const updatedUser = {
        ...user,
        points: (user?.points || 0) + validation.coupon.points,
        usedCoupons: [...(user?.usedCoupons || []), couponCode.toUpperCase()],
        discounts: {
          ...(user?.discounts || {}),
          [validation.coupon.type]: validation.coupon.discount
        }
      }

      await authService.updateProfile(updatedUser)
      updateUser(updatedUser)

      setCouponMessage(`¡Cupón canjeado exitosamente! +${validation.coupon.points} puntos. ${validation.coupon.description}`)
      setCouponCode('')
      
      setTimeout(() => {
        setShowCouponModal(false)
        setCouponMessage('')
      }, 3000)

    } catch (error) {
      setCouponMessage('Error al canjear el cupón. Inténtalo de nuevo.')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleServiceClick = (service) => {
    if (service.coupon) {
      setShowCouponModal(true)
      return
    }
    if (service.whatsapp) {
      setShowWhatsAppModal(true)
      return
    }
    // Para otros servicios, seguir el comportamiento normal
  }

  const handleWhatsAppContact = () => {
    const phoneNumber = '7444434017'
    const message = 'Hola, me interesa el servicio de tintorería a domicilio.'
    const whatsappUrl = `https://wa.me/521${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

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
      link: '/tintoreria',
      whatsapp: true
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
      icon: '🎫', 
      title: 'Canjear cupones', 
      description: 'Canjea tus cupones por puntos y descuentos',
      link: '#',
      coupon: true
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
                  : user?.firstName || 'Usuario'}
              </h1>
              <div className="divider"></div>
              <div className="points-section">
                <span className="points-label">{user?.points || 550} puntos</span>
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
                service.coupon ? (
                  <div
                    key={index}
                    onClick={() => handleServiceClick(service)}
                    className={`service-card coupon-card`}
                  >
                    <div className="service-icon">{service.icon}</div>
                    <h3 className="service-title">{service.title}</h3>
                  </div>
                ) : service.whatsapp ? (
                  <div
                    key={index}
                    onClick={() => handleServiceClick(service)}
                    className={`service-card whatsapp-card`}
                  >
                    <div className="service-icon">{service.icon}</div>
                    <h3 className="service-title">{service.title}</h3>
                  </div>
                ) : (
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
                )
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Modal de cupones */}
      {showCouponModal && (
        <div className="coupon-modal-overlay">
          <div className="coupon-modal">
            <div className="coupon-modal-header">
              <h2>Canjear Cupón</h2>
              <button 
                className="modal-close-btn"
                onClick={() => {
                  setShowCouponModal(false)
                  setCouponCode('')
                  setCouponMessage('')
                }}
              >
                ×
              </button>
            </div>
            
            <div className="coupon-modal-content">
              <p className="coupon-instructions">
                Ingresa tu código de cupón para obtener puntos y descuentos especiales:
              </p>
              
              
              <div className="coupon-input-section">
                <input
                  type="text"
                  placeholder="Ingresa tu código de cupón"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  className="coupon-input"
                  disabled={isProcessing}
                />
                <button 
                  onClick={handleCouponRedeem}
                  className="coupon-redeem-btn"
                  disabled={isProcessing || !couponCode.trim()}
                >
                  {isProcessing ? 'Procesando...' : 'Canjear'}
                </button>
              </div>
              
              {couponMessage && (
                <div className={`coupon-message ${couponMessage.includes('exitosamente') ? 'success' : 'error'}`}>
                  {couponMessage}
                </div>
              )}
              
              <div className="current-points">
                Puntos actuales: <strong>{user?.points || 550}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Modal de WhatsApp */}
      {showWhatsAppModal && (
        <div className="whatsapp-modal-overlay">
          <div className="whatsapp-modal">
            <div className="whatsapp-modal-header">
              <h2>Tintorería a Domicilio</h2>
              <button 
                className="modal-close-btn"
                onClick={() => setShowWhatsAppModal(false)}
              >
                ×
              </button>
            </div>
            
            <div className="whatsapp-modal-content">
              <div className="whatsapp-icon">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
              </div>
              
              <p className="whatsapp-message">
                ¡Contáctanos por WhatsApp para solicitar nuestro servicio de tintorería a domicilio!
              </p>
              
              <div className="whatsapp-details">
                <p><strong>Número:</strong> 744 443 4017</p>
                <p><strong>Horario:</strong> Lunes a Domingo 8:00 AM - 8:00 PM</p>
              </div>
              
              <button 
                onClick={handleWhatsAppContact}
                className="whatsapp-contact-btn"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Contactar por WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard