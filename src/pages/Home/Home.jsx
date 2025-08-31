import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { useAuth } from '../../context/AuthContext'
import './Home.css'

const Home = () => {
  const welcomeCardRef = useRef()
  const { user } = useAuth()

  useEffect(() => {
    // Animación de entrada para la tarjeta de bienvenida
    gsap.fromTo(welcomeCardRef.current, 
      { opacity: 0, y: 50, scale: 0.95 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 1.2, 
        ease: "power2.out",
        delay: 0.3
      }
    )
  }, [])

  return (
    <div className="home-page">
      {/* Imagen de fondo con overlay */}
      <div className="background-image">
        <img src="/images/ALDILA/17.jpeg" alt="Resort Background" />
        <div className="background-overlay"></div>
      </div>

      {/* Contenido principal */}
      <div className="home-content">
        <div ref={welcomeCardRef} className="welcome-card">
          {/* Sección izquierda - Texto de bienvenida */}
          <div className="welcome-text">
            <h1 className="welcome-title">Bienvenido</h1>
            <h3 className="welcome-subtitle-part1">
              a la página de recompensas de
            </h3>
            <h2 className="welcome-subtitle-part2">
              Casas y Villas.
            </h2>
            <p className="welcome-description">
              Disfruta de promociones exclusivas, 
              descuentos especiales y servicios de 
              lujo, creados para hacer cada estancia 
              aún más extraordinaria.
            </p>
            
            {!user && (
              <Link to="/register" className="register-button">
                Registrarse
              </Link>
            )}
          </div>

          {/* Sección derecha - Logo y login */}
          <div className="welcome-sidebar">
            <div className="logo-section">
              <img src="/images/gallery/logo-rewards.jpg" alt="Casas y Villas Rewards" className="rewards-logo" />
            </div>
            
            {!user && (
              <div className="login-section">
                <p className="login-question">¿Ya tienes cuenta?</p>
                <Link to="/login" className="login-link">
                  Inicia sesión
                </Link>
              </div>
            )}
            
            {user && (
              <div className="user-welcome">
                <p className="user-greeting">¡Hola, {user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.firstName || 'Usuario'}!</p>
                <p className="user-message">Bienvenido de vuelta</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home