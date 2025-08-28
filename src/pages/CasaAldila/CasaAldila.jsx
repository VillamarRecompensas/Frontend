import { useState, useEffect, useRef } from 'react'
import './CasaAldila.css'

const CasaAldila = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [currentBgImage, setCurrentBgImage] = useState(0)
  const sectionsRef = useRef([])

  // Background images that change with scroll - only Casa Aldila photos
  const backgroundImages = [
    '/images/ALDILA/13.jpeg',
    '/images/ALDILA/14.jpeg',
    '/images/ALDILA/15.jpeg',
    '/images/ALDILA/16.jpeg',
    '/images/ALDILA/17.jpeg',
    '/images/ALDILA/18.jpeg',
    '/images/ALDILA/19.jpeg',
    '/images/ALDILA/20.jpeg'
  ]

  // Array de imágenes para el carrusel - más fotos de Casa Aldila
  const carouselImages = [
    '/images/ALDILA/1.jpeg',
    '/images/ALDILA/2.jpeg',
    '/images/ALDILA/3.jpeg',
    '/images/ALDILA/4.jpeg',
    '/images/ALDILA/5.jpeg',
    '/images/ALDILA/6.jpeg',
    '/images/ALDILA/7.jpeg',
    '/images/ALDILA/8.jpeg',
    '/images/ALDILA/9.jpeg',
    '/images/ALDILA/10.jpeg',
    '/images/ALDILA/11.jpeg',
    '/images/ALDILA/12.jpeg'
  ]

  const servicios = [
    {
      id: 1,
      titulo: "Servicio de Transporte",
      descripcion: "Ponemos a tu disposición servicio de transporte para gestionar cualquier desplazamiento que necesites durante tu estancia. El pago se hará directamente al conductor.",
      icono: "🚗",
      detalles: "Pago directo al conductor"
    },
    {
      id: 2,
      titulo: "Tintorería a Domicilio",
      descripcion: "Disfruta del servicio de tintorería en la comodidad de tu villa. Llamar por teléfono al (744 443 4017). Costo mínimo: $400 MXN.",
      icono: "👔",
      detalles: "Tel: (744) 443-4017 | Mínimo: $400 MXN"
    },
    {
      id: 3,
      titulo: "Servicio de Compras",
      descripcion: "Ofrecemos compras básicas para el día de tu llegada. Nuestro equipo de trabajo estará en contacto unos días antes de tu llegada para que le puedas compartir tu lista básica de supermercado. El servicio tiene un costo de $250 MXN.",
      icono: "🛒",
      detalles: "Costo: $250 MXN"
    },
    {
      id: 4,
      titulo: "Servicio de Masajes",
      descripcion: "Disfruta de una sesión de masajes a domicilio con nuestro equipo de masajistas profesionales.",
      icono: "💆‍♀️",
      detalles: "Masajistas profesionales"
    },
    {
      id: 5,
      titulo: "Renta de Equipo Acuático",
      descripcion: "Ofrecemos equipo para actividades acuáticas como SUP, kayaks y motos acuáticas. Reserva con 1 día de anticipación.",
      icono: "🏄‍♀️",
      detalles: "Reserva con 1 día de anticipación"
    },
    {
      id: 6,
      titulo: "Renta de Barcos y Yates",
      descripcion: "Renta una lancha o barco para disfrutar del mar. Reserva con 2 días de anticipación.",
      icono: "🛥️",
      detalles: "Reserva con 2 días de anticipación"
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
    <div className="casa-aldila-page">
      {/* Background Image that changes with scroll */}
      <div 
        className="background-image"
        style={{ backgroundImage: `url(${backgroundImages[currentBgImage]})` }}
      />
      
      {/* Hero Section con foto portada */}
      <section ref={el => sectionsRef.current[0] = el} className="hero-casa-aldila">
        <div className="hero-image-container">
          <img 
            src="/images/ALDILA/12.jpeg" 
            alt="Casa Aldila" 
            className="hero-image"
          />
          <div className="hero-overlay">
            <div className="hero-content">
              <h1>Casa Aldila</h1>
              <p>Tu refugio de lujo frente al mar en Acapulco</p>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Section */}
      <section ref={el => sectionsRef.current[1] = el} id="servicios" className="servicios-section">
        <div className="container">
          <h2>Servicios Incluidos</h2>
          <p className="servicios-intro">
            Disfruta de estos servicios exclusivos durante tu estancia en Casa Aldila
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
      <section ref={el => sectionsRef.current[2] = el} className="galeria-carrusel">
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
                      <img src={image} alt={`Casa Aldila ${index + 1}`} />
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
      <section ref={el => sectionsRef.current[3] = el} className="info-adicional">
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <h3>📍 Ubicación Privilegiada</h3>
              <p>Casa Aldila se encuentra en una ubicación exclusiva con acceso directo a la playa y vistas panorámicas al océano Pacífico.</p>
            </div>
            <div className="info-card">
              <h3>🏖️ Experiencia Única</h3>
              <p>Vive una experiencia inolvidable con todos los servicios de lujo que hacen de tu estancia algo extraordinario.</p>
            </div>
            <div className="info-card">
              <h3>📞 Contacto Directo</h3>
              <p>Para reservaciones y servicios especiales, contacta directamente con nuestro equipo especializado.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CasaAldila