import { useState, useEffect, useRef } from 'react'
import './Puntos.css'

const Puntos = () => {
  const [visibleCoupons, setVisibleCoupons] = useState([])
  const [currentBgImage, setCurrentBgImage] = useState(0)
  const sectionsRef = useRef([])

  // Imágenes de fondo que cambiarán con el scroll - mix de ambas carpetas
  const backgroundImages = [
    '/images/ALDILA/21.jpeg',
    '/images/LONTANANZA/9.jpeg',
    '/images/ALDILA/22.jpeg',
    '/images/LONTANANZA/10.jpeg',
    '/images/ALDILA/23.jpeg',
    '/images/LONTANANZA/11.jpeg',
    '/images/ALDILA/24.jpeg',
    '/images/LONTANANZA/12.jpeg',
    '/images/ALDILA/25.jpeg',
    '/images/LONTANANZA/13.jpeg',
    '/images/ALDILA/26.jpeg',
    '/images/LONTANANZA/14.jpeg'
  ]

  // Cupones ocultos que se revelan al interactuar
  const cupones = [
    {
      id: 1,
      codigo: "WELCOME20",
      descuento: "20% OFF",
      descripcion: "Descuento para nuevos usuarios",
      requisitos: "Mínimo 1000 puntos",
      color: "#ff6b6b"
    },
    {
      id: 2,
      codigo: "SUMMER15",
      descuento: "15% OFF",
      descripcion: "Promoción de verano",
      requisitos: "Válido hasta diciembre 2025",
      color: "#4ecdc4"
    },
    {
      id: 3,
      codigo: "LOYALTY25",
      descuento: "25% OFF",
      descripcion: "Para miembros VIP",
      requisitos: "Solo miembros Oro",
      color: "#45b7d1"
    },
    {
      id: 4,
      codigo: "WEEKEND10",
      descuento: "10% OFF",
      descripcion: "Especial fin de semana",
      requisitos: "Estancias de viernes a domingo",
      color: "#96ceb4"
    }
  ]

  // Información detallada del sistema de puntos
  const sistemaInfo = [
    {
      titulo: "¿Cómo Funcionan los Puntos?",
      contenido: "Nuestro sistema de puntos te recompensa por cada reserva. Acumula puntos y canjéalos por descuentos, upgrades y servicios exclusivos.",
      icono: "⭐"
    },
    {
      titulo: "Ganar Puntos",
      contenido: "Gana 1 punto por cada $10 MXN gastados en reservas. Obtén puntos extra por reseñas, referidos y actividades especiales.",
      icono: "💰"
    },
    {
      titulo: "Usar Puntos",
      contenido: "100 puntos = $50 MXN de descuento. Los puntos pueden usarse para descuentos, upgrades de habitación o servicios adicionales.",
      icono: "🎁"
    },
    {
      titulo: "Niveles de Membresía",
      contenido: "Bronce (0-999), Plata (1,000-4,999), Oro (5,000+). Cada nivel desbloquea beneficios exclusivos y multiplica tus puntos.",
      icono: "🏆"
    }
  ]

  // Actividades para ganar puntos
  const actividades = [
    {
      actividad: "Reserva de Habitación",
      puntos: "1 punto por cada $10 MXN",
      multiplicador: "x1 Bronce, x2 Plata, x3 Oro",
      icono: "🏨"
    },
    {
      actividad: "Referir Amigos",
      puntos: "500 puntos",
      multiplicador: "Por cada amigo que se registre",
      icono: "👥"
    },
    {
      actividad: "Escribir Reseña",
      puntos: "100 puntos",
      multiplicador: "Por reseña verificada",
      icono: "⭐"
    },
    {
      actividad: "Seguir en Redes Sociales",
      puntos: "50 puntos",
      multiplicador: "Por plataforma seguida",
      icono: "📱"
    },
    {
      actividad: "Celebrar Cumpleaños",
      puntos: "200 puntos",
      multiplicador: "Regalo anual",
      icono: "🎂"
    },
    {
      actividad: "Completar Perfil",
      puntos: "150 puntos",
      multiplicador: "Una sola vez",
      icono: "📝"
    }
  ]

  // Formas de canjear puntos
  const canjes = [
    {
      item: "Descuento en Reserva",
      costo: "100 puntos = $50 MXN",
      descripcion: "Aplica descuento directo a tu reserva",
      disponible: true
    },
    {
      item: "Upgrade de Habitación",
      costo: "300 puntos",
      descripcion: "Mejora automática a la siguiente categoría",
      disponible: true
    },
    {
      item: "Desayuno Gratis",
      costo: "150 puntos",
      descripcion: "Desayuno continental para 2 personas",
      disponible: true
    },
    {
      item: "Late Check-out",
      costo: "75 puntos",
      descripcion: "Salida hasta las 4:00 PM sin costo",
      disponible: true
    },
    {
      item: "Servicio de Spa",
      costo: "400 puntos",
      descripcion: "Masaje relajante de 60 minutos",
      disponible: true
    },
    {
      item: "Transporte Aeropuerto",
      costo: "250 puntos",
      descripcion: "Traslado ida o vuelta al aeropuerto",
      disponible: true
    }
  ]

  // Detectar scroll y cambiar imagen de fondo
  useEffect(() => {
    const handleScroll = () => {
      const sections = sectionsRef.current
      const scrollPosition = window.scrollY + window.innerHeight / 2

      sections.forEach((section, index) => {
        if (section) {
          const { offsetTop, offsetHeight } = section
          if (scrollPosition >= offsetTop && scrollPosition <= offsetTop + offsetHeight) {
            setCurrentBgImage(index % backgroundImages.length)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [backgroundImages.length])

  // Revelar cupones al hacer clic en elementos específicos
  const revelarCupon = (cuponId) => {
    if (!visibleCoupons.includes(cuponId)) {
      setVisibleCoupons([...visibleCoupons, cuponId])
    }
  }

  return (
    <div className="puntos-page">
      {/* Background Image que cambia con scroll */}
      <div 
        className="background-image"
        style={{ backgroundImage: `url(${backgroundImages[currentBgImage]})` }}
      />
      
      {/* Hero Section */}
      <section 
        ref={el => sectionsRef.current[0] = el}
        className="hero-puntos"
      >
        <div className="container">
          <h1>Sistema de Puntos</h1>
          <p>Cada reserva te acerca a increíbles recompensas</p>
          <div className="puntos-counter">
            <span className="counter-number">1,250</span>
            <span className="counter-label">Puntos Disponibles</span>
          </div>
        </div>
      </section>

      {/* Sistema Info */}
      <section 
        ref={el => sectionsRef.current[1] = el}
        className="sistema-info"
      >
        <div className="container">
          <h2>¿Cómo Funciona?</h2>
          <div className="info-grid">
            {sistemaInfo.map((info, index) => (
              <div key={index} className="info-card" onClick={() => revelarCupon(1)}>
                <div className="info-icono">{info.icono}</div>
                <h3>{info.titulo}</h3>
                <p>{info.contenido}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ganar Puntos */}
      <section 
        ref={el => sectionsRef.current[2] = el}
        className="ganar-puntos"
      >
        <div className="container">
          <h2>Actividades para Ganar Puntos</h2>
          <p className="section-subtitle">
            Descubre todas las formas de acumular puntos en nuestro programa
          </p>
          <div className="actividades-grid">
            {actividades.map((actividad, index) => (
              <div 
                key={index} 
                className="actividad-card"
                onClick={() => index === 2 && revelarCupon(2)} // Cupon oculto en reseñas
              >
                <div className="actividad-icono">{actividad.icono}</div>
                <h4>{actividad.actividad}</h4>
                <div className="puntos-info">
                  <span className="puntos-cantidad">{actividad.puntos}</span>
                  <small className="multiplicador">{actividad.multiplicador}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Canjear Puntos */}
      <section 
        ref={el => sectionsRef.current[3] = el}
        className="canjear-puntos"
      >
        <div className="container">
          <h2>¿Qué Puedes Canjear?</h2>
          <p className="section-subtitle">
            Usa tus puntos para obtener increíbles beneficios
          </p>
          <div className="canjes-grid">
            {canjes.map((canje, index) => (
              <div 
                key={index} 
                className="canje-card"
                onClick={() => index === 4 && revelarCupon(3)} // Cupon oculto en spa
              >
                <div className="canje-header">
                  <h4>{canje.item}</h4>
                  <span className="canje-costo">{canje.costo}</span>
                </div>
                <p>{canje.descripcion}</p>
                <button className="btn-canjear">Canjear</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consejos y Trucos */}
      <section 
        ref={el => sectionsRef.current[4] = el}
        className="consejos-section"
      >
        <div className="container">
          <h2>💡 Consejos para Maximizar tus Puntos</h2>
          <div className="consejos-grid">
            <div 
              className="consejo-card"
              onClick={() => revelarCupon(4)} // Cupon oculto aquí
            >
              <h4>🎯 Reserva Directamente</h4>
              <p>Obtén puntos extra reservando directamente en nuestro sitio web en lugar de terceros.</p>
            </div>
            <div className="consejo-card">
              <h4>📅 Planifica con Anticipación</h4>
              <p>Las reservas con más de 30 días de anticipación reciben 50 puntos bonus.</p>
            </div>
            <div className="consejo-card">
              <h4>🎉 Aprovecha las Promociones</h4>
              <p>Durante fechas especiales puedes ganar puntos dobles o triples.</p>
            </div>
            <div className="consejo-card">
              <h4>⏰ Mantente Activo</h4>
              <p>Los puntos expiran después de 12 meses de inactividad, ¡úsalos regularmente!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cupones Revelados */}
      {visibleCoupons.length > 0 && (
        <section className="cupones-section">
          <div className="container">
            <h2>🎉 ¡Cupones Desbloqueados!</h2>
            <p>Has encontrado cupones especiales por explorar nuestra página</p>
            <div className="cupones-grid">
              {cupones
                .filter(cupon => visibleCoupons.includes(cupon.id))
                .map(cupon => (
                  <div 
                    key={cupon.id} 
                    className="cupon-card"
                    style={{ borderLeftColor: cupon.color }}
                  >
                    <div className="cupon-header">
                      <span className="cupon-descuento" style={{ backgroundColor: cupon.color }}>
                        {cupon.descuento}
                      </span>
                      <div className="cupon-info">
                        <h4>{cupon.descripcion}</h4>
                        <p className="cupon-codigo">Código: <strong>{cupon.codigo}</strong></p>
                      </div>
                    </div>
                    <p className="cupon-requisitos">{cupon.requisitos}</p>
                    <button className="btn-usar-cupon">Usar Cupón</button>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* Progress Indicator */}
      <div className="cupones-progress">
        <p>Cupones encontrados: {visibleCoupons.length}/4</p>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${(visibleCoupons.length / 4) * 100}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default Puntos