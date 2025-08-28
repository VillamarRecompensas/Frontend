import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Register.css'

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')
  const { register, isLoading } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    const result = await register(formData)
    if (result.success) {
      navigate('/login')
    } else {
      setError(result.error || 'Error al registrar usuario')
    }
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-card">
          {/* Logo y títulos */}
          <div className="register-header">
            <div className="logo-section">
              <img src="/images/gallery/logo-rewards.jpg" alt="Hotel Logo" className="register-logo" />
            </div>
            
            <div className="register-titles">
              <h1 className="main-title">Crear Cuenta</h1>
              <h3 className="subtitle">
                Únete a casas y villas rewards
              </h3>
            </div>
          </div>

          <div className="register-divider"></div>
          
          {/* Formulario de registro */}
          <div className="register-form-section">
            {error && <div className="error-message">{error}</div>}
          
            <form onSubmit={handleSubmit} className="register-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">Nombre</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="lastName">Apellido</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                    className="form-input"
                  />
                </div>
              </div>
              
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
              
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirmar Contraseña</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="form-input"
                />
              </div>
              
              <button 
                type="submit" 
                className="register-button"
                disabled={isLoading}
              >
                {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
              </button>
            </form>
          </div>

          {/* Link de login */}
          <div className="login-link-section">
            <p>
              ¿Ya tienes cuenta? <Link to="/login" className="login-link">Inicia sesión aquí</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register