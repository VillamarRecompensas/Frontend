import { useState } from 'react'
import { useAuth } from '../../../context/AuthContext'
import './RegisterForm.css'

const RegisterForm = ({ onSuccess, onError }) => {
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const { register, isLoading } = useAuth()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      onError?.('Las contraseñas no coinciden')
      return
    }

    console.log('=== DEBUG INFO ===')
    console.log('Form data being submitted:', formData)
    console.log('Form data types:', {
      username: typeof formData.username,
      firstName: typeof formData.firstName,
      lastName: typeof formData.lastName,
      email: typeof formData.email,
      password: typeof formData.password
    })
    console.log('API Base URL from env:', import.meta.env.VITE_API_BASE_URL)
    console.log('Current location:', window.location.href)
    
    try {
      const result = await register(formData)
      if (result.success) {
        onSuccess?.()
      } else {
        onError?.(result.error || 'Error al registrar usuario')
      }
    } catch (error) {
      console.error('Register form error:', error)
      onError?.(error.message || 'Error al registrar usuario')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="register-form">
      <div className="form-group">
        <label htmlFor="username">Nombre de Usuario</label>
        <input
          type="text"
          id="username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
          disabled={isLoading}
        />
      </div>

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
          />
        </div>
      </div>
      
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          disabled={isLoading}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="password">Contrase�a</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          disabled={isLoading}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="confirmPassword">Confirmar Contrase�a</label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          disabled={isLoading}
        />
      </div>
      
      <button 
        type="submit" 
        className="btn btn-primary btn-full"
        disabled={isLoading}
      >
        {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
      </button>
    </form>
  )
}

export default RegisterForm