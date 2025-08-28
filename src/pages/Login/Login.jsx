import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Login.css'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [resetEmail, setResetEmail] = useState('')
  const [error, setError] = useState('')
  const [resetMessage, setResetMessage] = useState('')
  const [showResetSuccess, setShowResetSuccess] = useState(false)
  const { login, isLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleResetEmailChange = (e) => {
    setResetEmail(e.target.value)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    const result = await login(formData)
    if (result.success) {
      // Redirigir a la página que intentó acceder o al dashboard por defecto
      const from = location.state?.from?.pathname || '/dashboard'
      navigate(from, { replace: true })
    } else {
      setError(result.error || 'Error al iniciar sesión')
    }
  }

  const handlePasswordReset = async (e) => {
    e.preventDefault()
    setResetMessage('')
    
    if (!resetEmail) {
      setResetMessage('Por favor ingresa tu correo electrónico')
      return
    }
    
    // Aquí conectarás con tu API más adelante
    console.log('Password reset for:', resetEmail)
    
    // Simulación temporal
    setShowResetSuccess(true)
    setResetEmail('')
    setTimeout(() => {
      setShowResetSuccess(false)
    }, 5000)
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          {/* Logo y títulos */}
          <div className="login-header">
            <div className="logo-section">
              <img src="/images/gallery/logo-rewards.jpg" alt="Hotel Logo" className="login-logo" />
            </div>
            
            <div className="login-titles">
              <h1 className="main-title">Iniciar Sesión</h1>
              <h3 className="subtitle">
                Bienvenido de nuevo a casas y villas rewards
              </h3>
            </div>
          </div>

          <div className="login-divider"></div>
          
          {/* Formulario de login */}
          <div className="login-form-section">
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Correo electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Contraseña</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="form-input"
                />
              </div>
              
              <button 
                type="submit" 
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
              </button>
            </form>
          </div>

          {/* Sección de recuperar contraseña */}
          <div className="password-reset-section">
            <h4 className="reset-title">¿Olvidaste tu contraseña?</h4>
            <p className="reset-description">
              Ingresa el correo electrónico asociado a tu cuenta para poder 
              reestablecer la contraseña
            </p>
            
            <form onSubmit={handlePasswordReset} className="reset-form">
              <div className="form-group">
                <input
                  type="email"
                  value={resetEmail}
                  onChange={handleResetEmailChange}
                  placeholder="Correo electrónico"
                  className="form-input"
                />
              </div>
              
              <button type="submit" className="reset-button">
                Reestablecer contraseña
              </button>
            </form>
            
            {showResetSuccess && (
              <div className="success-message">
                <span className="success-icon">✓</span>
                ¡Listo! Te hemos enviado un correo electrónico con los pasos para 
                reestablecer tu contraseña.
              </div>
            )}
            
            {resetMessage && (
              <div className="reset-error">{resetMessage}</div>
            )}
          </div>

          {/* Link de registro */}
          <div className="register-link-section">
            <p>
              ¿No tienes cuenta? <Link to="/register" className="register-link">Regístrate aquí</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login