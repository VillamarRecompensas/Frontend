import { useState, useEffect, useRef } from 'react'
import './VillaLontananza.css'

const VillaLontananza = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [currentBgImage, setCurrentBgImage] = useState(0)
  const sectionsRef = useRef([])

  // Background images that change with scroll - only Villa Lontananza photos
  const backgroundImages = [
    '/images/LONTANANZA/9.jpeg',
    '/images/LONTANANZA/10.jpeg',
    '/images/LONTANANZA/11.jpeg',
    '/images/LONTANANZA/12.jpeg',
    '/images/LONTANANZA/13.jpeg',
    '/images/LONTANANZA/14.jpeg',
    '/images/LONTANANZA/15.jpeg',
    '/images/LONTANANZA/16.jpeg'
  ]

  // Array de imágenes para el carrusel - más fotos de Villa Lontananza
  const carouselImages = [
    '/images/LONTANANZA/1.jpeg',
    '/images/LONTANANZA/2.jpeg',
    '/images/LONTANANZA/3.jpeg',
    '/images/LONTANANZA/4.jpeg',
    '/images/LONTANANZA/5.jpeg',
    '/images/LONTANANZA/6.jpeg',
    '/images/LONTANANZA/7.jpeg',
    '/images/LONTANANZA/8.jpeg'
  ]

  const caracteristicas = [
    {
      id: 1,
      titulo: "Club Las Brisas",
      descripcion: "Acceso al Club Las Brisas para disfrutar de sus instalaciones.",
      icono: "🏖️",
      detalles: "Acceso completo incluido"
    },
    {
      id: 2,
      titulo: "Seguridad 24/7",
      descripcion: "Vigilancia continua para garantizar tu tranquilidad durante la estancia.",
      icono: "🛡️",
      detalles: "Vigilancia las 24 horas"
    },
    {
      id: 3,
      titulo: "Servicios Adicionales",
      descripcion: "Reservas de transporte, tintorería, compras a domicilio y más.",
      icono: "🛎️",
      detalles: "Múltiples servicios disponibles"
    },
    {
      id: 4,
      titulo: "Wi-Fi Incluido",
      descripcion: "Conéctate sin costo a nuestra red inalámbrica de alta velocidad.",
      icono: "📶",
      detalles: "Alta velocidad sin costo"
    }
  ]

  const servicios = [
    {
      id: 1,
      titulo: "Limpieza Diaria",
      descripcion: "Servicio de limpieza diario para mantener la villa en óptimas condiciones.",
      icono: "🧹",
      detalles: "Servicio diario incluido"
    },
    {
      id: 2,
      titulo: "Desayuno Continental",
      descripcion: "Disfruta de un delicioso desayuno continental incluido.",
      icono: "🥐",
      detalles: "Incluido en tu estancia"
    },
    {
      id: 3,
      titulo: "Acceso al SPA",
      descripcion: "Relájate con acceso al SPA y sus tratamientos revitalizantes.",
      icono: "💆‍♀️",
      detalles: "Tratamientos disponibles"
    },
    {
      id: 4,
      titulo: "Servicio de Concierge",
      descripcion: "Asistencia personalizada para cubrir todas tus necesidades.",
      icono: "🎩",
      detalles: "Asistencia personalizada"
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

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [carouselImages.length])

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
    )
  }

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? carouselImages.length - 1 : prevIndex - 1
    )
  }

  const goToImage = (index) => {
    setCurrentImageIndex(index)
  }

  return (
    <div className="villa-lontananza-page">
      {/* Background Image that changes with scroll */}
      <div 
        className="background-image"
        style={{ backgroundImage: `url(${backgroundImages[currentBgImage]})` }}
      />
      
      {/* Hero Section con foto portada */}
      <section ref={el => sectionsRef.current[0] = el} className="hero-villa-lontananza">
        <div className="hero-image-container">
          <img 
            src="/images/LONTANANZA/8.jpeg" 
            alt="Villa Lontananza" 
            className="hero-image"
          />
          <div className="hero-overlay">
            <div className="hero-content">
              <h1>Villa Lontananza</h1>
              <p>Elegancia y tranquilidad en el paraíso acapulqueño</p>
            </div>
          </div>
        </div>
      </section>

      {/* Características Section */}
      <section ref={el => sectionsRef.current[1] = el} className="caracteristicas-section">
        <div className="container">
          <h2>Características</h2>
          <p className="servicios-intro">
            Disfruta de estas características exclusivas en Villa Lontananza
          </p>
          
          <div className="servicios-grid">
            {caracteristicas.map(caracteristica => (
              <div key={caracteristica.id} className="servicio-card">
                <div className="servicio-header">
                  <div className="servicio-icono">{caracteristica.icono}</div>
                  <h3>{caracteristica.titulo}</h3>
                </div>
                <p className="servicio-descripcion">{caracteristica.descripcion}</p>
                <div className="servicio-detalles">
                  <small>{caracteristica.detalles}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Servicios Section */}
      <section ref={el => sectionsRef.current[2] = el} id="servicios" className="servicios-section">
        <div className="container">
          <h2>Servicios Incluidos</h2>
          <p className="servicios-intro">
            Disfruta de estos servicios incluidos durante tu estancia en Villa Lontananza
          </p>
          
          <div className="servicios-grid">
            {servicios.map(servicio => (
              <div key={servicio.id} className="servicio-card">
                <div className="servicio-header">
                  <div className="servicio-icono">{servicio.icono}</div>
                  <h3>{servicio.titulo}</h3>
                </div>
                <p className="servicio-descripcion">{servicio.descripcion}</p>
                <div className="servicio-detalles">
                  <small>{servicio.detalles}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galería Carrusel */}
      <section ref={el => sectionsRef.current[3] = el} className="galeria-carrusel">
        <div className="container">
          <h2>Galería de Imágenes</h2>
          <div className="carousel-container">
            <div className="carousel-wrapper">
              <button className="carousel-btn prev" onClick={prevImage}>
                &#8249;
              </button>
              
              <div className="carousel-images">
                <div 
                  className="carousel-track"
                  style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
                >
                  {carouselImages.map((image, index) => (
                    <div key={index} className="carousel-slide">
                      <img src={image} alt={`Villa Lontananza ${index + 1}`} />
                    </div>
                  ))}
                </div>
              </div>
              
              <button className="carousel-btn next" onClick={nextImage}>
                &#8250;
              </button>
            </div>
            
            {/* Indicadores */}
            <div className="carousel-indicators">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
                  onClick={() => goToImage(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Información adicional */}
      <section ref={el => sectionsRef.current[4] = el} className="info-adicional">
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <h3>🏖️ Vista Espectacular</h3>
              <p>Villa Lontananza ofrece vistas incomparables del océano Pacífico con espacios amplios y elegantemente diseñados para tu máximo confort.</p>
            </div>
            <div className="info-card">
              <h3>🌅 Privacidad Total</h3>
              <p>Disfruta de la máxima privacidad en un entorno exclusivo donde cada detalle ha sido pensado para ofrecerte una experiencia inolvidable.</p>
            </div>
            <div className="info-card">
              <h3>🍽️ Servicios Premium</h3>
              <p>Accede a servicios de primera clase que harán de tu estancia una experiencia única llena de lujo y comodidad.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default VillaLontananza