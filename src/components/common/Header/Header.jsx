import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'
import './Header.css'

const Header = () => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
    setIsDropdownOpen(false)
  }

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }

  const handleLogout = async () => {
    await logout()
    closeMenu()
    navigate('/')
  }

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="logo" onClick={closeMenu}>
            <img src="/images/gallery/logo-rewards.jpg" alt="Casas y Villas" className="logo-img" />
          </Link>
          
          <button className="mobile-menu-btn" onClick={toggleMenu}>
            <div className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>

          {isMenuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <div className="nav-links">
              <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} onClick={closeMenu}>INICIO</Link>
              <Link to="/puntos" className={`nav-link ${location.pathname === '/puntos' ? 'active' : ''}`} onClick={closeMenu}>PUNTOS</Link>
              <Link to="/beneficios" className={`nav-link ${location.pathname === '/beneficios' ? 'active' : ''}`} onClick={closeMenu}>BENEFICIOS</Link>
              <div className="dropdown">
                <span className={`nav-link dropdown-trigger ${(location.pathname === '/casa-aldila' || location.pathname === '/villa-lontananza') ? 'active' : ''}`} onClick={toggleDropdown}>
                  NUESTRAS OFERTAS
                </span>
                <div className={`dropdown-menu ${isDropdownOpen ? 'mobile-open' : ''}`}>
                  <Link to="/casa-aldila" className={`dropdown-item ${location.pathname === '/casa-aldila' ? 'active' : ''}`} onClick={closeMenu}>Casa Aldila</Link>
                  <Link to="/villa-lontananza" className={`dropdown-item ${location.pathname === '/villa-lontananza' ? 'active' : ''}`} onClick={closeMenu}>Villa Lontananza</Link>
                </div>
              </div>
              <Link to="/reservas" className={`nav-link ${location.pathname === '/reservas' ? 'active' : ''}`} onClick={closeMenu}>RESERVAR</Link>
              {user && (
                <Link to="/dashboard" className={`nav-link user-dashboard-link ${location.pathname === '/dashboard' ? 'active' : ''}`} onClick={closeMenu}>MI PERFIL</Link>
              )}
            </div>

            {user && (
              <div className="user-info">
                <button onClick={handleLogout} className="logout-btn">SALIR</button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header