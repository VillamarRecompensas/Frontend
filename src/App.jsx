// src/App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AuthProvider } from './context/AuthContext'
import Header from './components/common/Header/Header'
import Footer from './components/common/Footer/Footer'
import ProtectedRoute from './components/common/ProtectedRoute/ProtectedRoute'
import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import Dashboard from './pages/Dashboard/Dashboard'
import ProfileEdit from './pages/ProfileEdit/ProfileEdit'
import Beneficios from './pages/Beneficios/Beneficios'
import CasaAldila from './pages/CasaAldila/CasaAldila'
import VillaLontananza from './pages/VillaLontananza/VillaLontananza'
import Puntos from './pages/Puntos/Puntos'
import NotFound from './pages/NotFound/NotFound'
import { useLenis } from './hooks/useLenis'
import './App.css'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  // useLenis() // Hook para inicializar Lenis smooth scroll - temporalmente deshabilitado

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="app">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/profile/edit" element={
                <ProtectedRoute>
                  <ProfileEdit />
                </ProtectedRoute>
              } />
              <Route path="/beneficios" element={<Beneficios />} />
              <Route path="/casa-aldila" element={<CasaAldila />} />
              <Route path="/villa-lontananza" element={<VillaLontananza />} />
              <Route path="/puntos" element={<Puntos />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App