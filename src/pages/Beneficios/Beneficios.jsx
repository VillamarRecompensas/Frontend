import { useState, useEffect, useRef } from 'react'
import './Beneficios.css'

const Beneficios = () => {
  const [currentBgImage, setCurrentBgImage] = useState(0)
  const sectionsRef = useRef([])

  // Background images that change with scroll - mix of both folders
  const backgroundImages = [
    '/images/ALDILA/1.jpeg',
    '/images/LONTANANZA/2.jpeg',
    '/images/ALDILA/3.jpeg',
    '/images/LONTANANZA/4.jpeg',
    '/images/ALDILA/5.jpeg',
    '/images/LONTANANZA/6.jpeg',
    '/images/ALDILA/7.jpeg',
    '/images/LONTANANZA/8.jpeg'
  ]
  const beneficios = [
    {
      id: 1,
      titulo: "Descuentos por Larga Estancia",
      descripcion: "Obtén descuentos exclusivos en estancias de 7 días o más. Entre más tiempo te quedes, mayores descuentos recibes.",
      icono: "🏖️",
      detalles: [
        "7-14 días: 10% de descuento",
        "15-30 días: 20% de descuento", 
        "30+ días: 30% de descuento"
      ]
    },
    {
      id: 2,
      titulo: "Ventaja de Afiliados",
      descripcion: "Disfruta de beneficios especiales como miembro de nuestro programa de lealtad.",
      icono: "⭐",
      detalles: [
        "Check-in prioritario",
        "Upgrade gratuito (sujeto a disponibilidad)",
        "Welcome drink de cortesía",
        "Wi-Fi premium gratuito"
      ]
    },
    {
      id: 3,
      titulo: "Festeja con Nosotros",
      descripcion: "¡Celebra tu cumpleaños con descuentos especiales! Presenta identificación oficial en tu mes de cumpleaños.",
      icono: "🎂",
      detalles: [
        "15% de descuento en tu cumpleaños",
        "Postre de cortesía",
        "Decoración especial en tu habitación",
        "Late check-out gratuito"
      ]
    }
  ]

  const membresias = [
    {
      nivel: "Bronce",
      puntos: "0 - 999 puntos",
      beneficios: [
        "Descuento del 5% en reservas",
        "Puntos por cada estancia",
        "Newsletter exclusivo"
      ],
      color: "#CD7F32"
    },
    {
      nivel: "Plata", 
      puntos: "1,000 - 4,999 puntos",
      beneficios: [
        "Descuento del 10% en reservas",
        "Check-in prioritario",
        "Amenidades gratuitas",
        "Puntos dobles en temporadas especiales"
      ],
      color: "#C0C0C0"
    },
    {
      nivel: "Oro",
      puntos: "5,000+ puntos",
      beneficios: [
        "Descuento del 15% en reservas",
        "Upgrade gratuito garantizado",
        "Concierge personal",
        "Acceso a áreas VIP",
        "Puntos triple en todas las estancias"
      ],
      color: "#FFD700"
    }
  ]

  const formasGanarPuntos = [
    {
      actividad: "Hospedaje",
      puntos: "1 punto por cada $10 MXN gastados",
      icono: "🏨"
    },
    {
      actividad: "Referir Amigos",
      puntos: "500 puntos por cada amigo que se registre",
      icono: "👥"
    },
    {
      actividad: "Reseñas",
      puntos: "100 puntos por reseña verificada",
      icono: "⭐"
    },
    {
      actividad: "Redes Sociales",
      puntos: "50 puntos por compartir en redes",
      icono: "📱"
    },
    {
      actividad: "Cumpleaños",
      puntos: "200 puntos de regalo en tu cumpleaños",
      icono: "🎁"
    }
  ]

  // Detect scroll and change background image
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

  return (
    <div className="beneficios-page">
      {/* Background Image that changes with scroll */}
      <div 
        className="background-image"
        style={{ backgroundImage: `url(${backgroundImages[currentBgImage]})` }}
      />
      <section ref={el => sectionsRef.current[0] = el} className="hero-beneficios">
        <div className="container">
          <h1>Beneficios Exclusivos</h1>
          <p>Descubre todas las ventajas de ser parte de nuestro programa de lealtad</p>
        </div>
      </section>

      <section ref={el => sectionsRef.current[1] = el} className="beneficios-principales">
        <div className="container">
          <h2>Nuestros Beneficios</h2>
          <div className="beneficios-grid">
            {beneficios.map(beneficio => (
              <div key={beneficio.id} className="beneficio-card">
                <div className="beneficio-icono">{beneficio.icono}</div>
                <h3>{beneficio.titulo}</h3>
                <p>{beneficio.descripcion}</p>
                <ul className="beneficio-detalles">
                  {beneficio.detalles.map((detalle, index) => (
                    <li key={index}>{detalle}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={el => sectionsRef.current[2] = el} className="membresias-section">
        <div className="container">
          <h2>Niveles de Membresía</h2>
          <p className="membresias-intro">Avanza de nivel y desbloquea beneficios exclusivos</p>
          <div className="membresias-grid">
            {membresias.map((membresia, index) => (
              <div key={index} className="membresia-card" style={{borderTopColor: membresia.color}}>
                <div className="membresia-header">
                  <h3 style={{color: membresia.color}}>{membresia.nivel}</h3>
                  <p className="puntos-rango">{membresia.puntos}</p>
                </div>
                <ul className="membresia-beneficios">
                  {membresia.beneficios.map((beneficio, idx) => (
                    <li key={idx}>{beneficio}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={el => sectionsRef.current[3] = el} className="ganar-puntos-section">
        <div className="container">
          <h2>¿Cómo Ganar Más Puntos?</h2>
          <p className="ganar-puntos-intro">Multiplica tus puntos con estas actividades</p>
          <div className="puntos-grid">
            {formasGanarPuntos.map((forma, index) => (
              <div key={index} className="puntos-card">
                <div className="puntos-icono">{forma.icono}</div>
                <h4>{forma.actividad}</h4>
                <p>{forma.puntos}</p>
              </div>
            ))}
          </div>
          
          <div className="puntos-tips">
            <h3>💡 Consejos para Maximizar tus Puntos</h3>
            <div className="tips-grid">
              <div className="tip">
                <h4>Reserva Directamente</h4>
                <p>Obtén puntos extra reservando directamente en nuestro sitio web</p>
              </div>
              <div className="tip">
                <h4>Temporadas Especiales</h4>
                <p>Durante promociones especiales puedes ganar puntos dobles o triples</p>
              </div>
              <div className="tip">
                <h4>Mantente Activo</h4>
                <p>Los puntos expiran después de 12 meses de inactividad</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Beneficios