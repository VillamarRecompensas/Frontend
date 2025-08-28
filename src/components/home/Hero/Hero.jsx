import { useEffect, useRef } from 'react'
import './Hero.css'

const Hero = () => {
  const heroRef = useRef()

  useEffect(() => {
    const hero = heroRef.current
    if (hero) {
      hero.style.backgroundImage = "url('/images/hero/hotel-exterior.jpg')"
    }
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-overlay">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Bienvenido a Casas y Villas</h1>
            <p className="hero-subtitle">
              Experimenta el lujo y la comodidad en destinos únicos
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">Reservar Ahora</button>
              <button className="btn btn-secondary">Ver Habitaciones</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero