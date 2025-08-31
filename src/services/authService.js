import api from './api';

// Mock service for testing - remove when API is ready
const mockMode = true; // Change to false when API is working

// Utility functions for multi-user storage
const getUsersDatabase = () => {
  const users = localStorage.getItem('usersDatabase');
  return users ? JSON.parse(users) : {};
};

const saveUserToDatabase = (email, userData) => {
  const usersDB = getUsersDatabase();
  usersDB[email] = userData;
  localStorage.setItem('usersDatabase', JSON.stringify(usersDB));
};

const getUserFromDatabase = (email) => {
  const usersDB = getUsersDatabase();
  return usersDB[email] || null;
};

// Initialize demo user if database is empty
const initializeDemoUser = () => {
  const usersDB = getUsersDatabase();
  const demoEmail = 'demo@villamar.com';
  
  if (!usersDB[demoEmail]) {
    const demoUser = {
      id: 1,
      firstName: 'Usuario',
      lastName: 'Demo', 
      email: demoEmail,
      phone: '+1234567890',
      address: '',
      city: '',
      country: '',
      birthDate: '',
      points: 550
    };
    saveUserToDatabase(demoEmail, demoUser);
  }
};

// Initialize demo user on service load
initializeDemoUser();

const mockAuthService = {
  async login(credentials) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check if user exists in database
        let user = getUserFromDatabase(credentials.email);
        
        if (user) {
          // User exists, load their data
          localStorage.setItem('authToken', 'mock-jwt-token');
          localStorage.setItem('user', JSON.stringify(user));
          resolve({ token: 'mock-jwt-token', user });
        } else {
          // User doesn't exist, reject login
          reject(new Error('Usuario no encontrado. Por favor, regístrate primero.'));
        }
      }, 1000);
    });
  },

  async register(userData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check if user already exists
        if (getUserFromDatabase(userData.email)) {
          reject(new Error('Este email ya está registrado'));
          return;
        }
        
        const user = {
          id: Date.now(), // Generate unique ID based on timestamp
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          phone: userData.phone || '',
          address: '',
          city: '',
          country: '',
          birthDate: '',
          points: 550
        };
        
        // Save user to database
        saveUserToDatabase(userData.email, user);
        
        localStorage.setItem('authToken', 'mock-jwt-token');
        localStorage.setItem('user', JSON.stringify(user));
        resolve({ token: 'mock-jwt-token', user });
      }, 1000);
    });
  },
};

export const authService = {
  async login(credentials) {
    if (mockMode) {
      return await mockAuthService.login(credentials);
    }
    
    try {
      const response = await api.post('/auth/login', credentials);
      const { token, user } = response.data;
      
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { token, user };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al iniciar sesión');
    }
  },

  async register(userData) {
    console.log('=== AuthService register called ===');
    console.log('Mock mode:', mockMode);
    
    if (mockMode) {
      return await mockAuthService.register(userData);
    }
    
    try {
      // Limpiar los datos y asegurar que todos los campos requeridos estén presentes
      const cleanData = {
        username: userData.username?.trim() || userData.email?.trim(), // Usar email si username está vacío
        firstName: userData.firstName?.trim(),
        lastName: userData.lastName?.trim(),
        email: userData.email?.trim(),
        password: userData.password
      };
      
      console.log('Sending registration data:', cleanData);
      console.log('Original userData:', userData);
      console.log('API Base URL:', import.meta.env.VITE_API_BASE_URL);
      console.log('Making request to:', '/auth/register');
      
      // Verificar que todos los campos requeridos estén presentes
      const missingFields = [];
      if (!cleanData.username) missingFields.push('username');
      if (!cleanData.firstName) missingFields.push('firstName');
      if (!cleanData.lastName) missingFields.push('lastName');
      if (!cleanData.email) missingFields.push('email');
      if (!cleanData.password) missingFields.push('password');
      
      if (missingFields.length > 0) {
        console.error('Missing fields:', missingFields);
        console.error('CleanData values:', {
          username: `"${cleanData.username}"`,
          firstName: `"${cleanData.firstName}"`,
          lastName: `"${cleanData.lastName}"`,
          email: `"${cleanData.email}"`,
          password: `"${cleanData.password ? '[PASSWORD PROVIDED]' : '[NO PASSWORD]'}"`
        });
        throw new Error(`Campos requeridos faltantes: ${missingFields.join(', ')}`);
      }
      
      const response = await api.post('/auth/register', cleanData);
      const { token, user } = response.data;
      
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { token, user };
    } catch (error) {
      console.error('Full registration error:', error);
      console.error('Registration error details:', error.response?.data);
      console.error('Error status:', error.response?.status);
      console.error('Error message:', error.message);
      
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        throw new Error('No se puede conectar con el servidor. ¿Está la API ejecutándose en el puerto 5000?');
      }
      
      if (!error.response) {
        throw new Error('Error de conexión con el servidor. Verifica que la API esté ejecutándose.');
      }
      
      throw new Error(error.response?.data?.message || 'Error al registrarse');
    }
  },

  async logout() {
    try {
      // Solo intentar logout en el servidor si no estamos en modo mock
      if (!mockMode) {
        await api.post('/auth/logout');
      }
    } catch (error) {
      // En caso de error (como endpoint no encontrado), solo log pero continuar
      console.warn('Error al hacer logout en el servidor:', error.message);
    } finally {
      // Siempre limpiar localStorage
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  },

  async refreshToken() {
    try {
      const response = await api.post('/auth/refresh');
      const { token } = response.data;
      
      localStorage.setItem('authToken', token);
      
      return token;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al renovar token');
    }
  },

  async getProfile() {
    try {
      const response = await api.get('/auth/profile');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al obtener perfil');
    }
  },

  async updateProfile(profileData) {
    if (mockMode) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const currentUser = this.getCurrentUser();
          const updatedUser = { 
            ...currentUser, 
            ...profileData
          };
          
          // Update in users database
          saveUserToDatabase(updatedUser.email, updatedUser);
          
          // Update current session
          localStorage.setItem('user', JSON.stringify(updatedUser));
          resolve(updatedUser);
        }, 1000);
      });
    }
    
    try {
      const currentUser = this.getCurrentUser();
      if (!currentUser?.id) {
        throw new Error('No se encontró información del usuario');
      }
      
      const response = await api.put(`/clientes/${currentUser.id}`, profileData);
      const updatedUser = response.data;
      
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      return updatedUser;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al actualizar perfil');
    }
  },

  async changePassword(passwordData) {
    if (mockMode) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (passwordData.currentPassword === 'wrongpassword') {
            reject(new Error('Contraseña actual incorrecta'));
          } else {
            resolve({ message: 'Contraseña actualizada exitosamente' });
          }
        }, 1000);
      });
    }
    
    try {
      const response = await api.put('/auth/change-password', passwordData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al cambiar contraseña');
    }
  },

  async getProfile() {
    if (mockMode) {
      return this.getCurrentUser();
    }
    
    try {
      const currentUser = this.getCurrentUser();
      if (!currentUser?.id) {
        throw new Error('No se encontró información del usuario');
      }
      
      const response = await api.get(`/clientes/${currentUser.id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al obtener perfil');
    }
  },

  async getUserPoints() {
    if (mockMode) {
      return { points: 550 };
    }
    
    try {
      const currentUser = this.getCurrentUser();
      if (!currentUser?.id) {
        throw new Error('No se encontró información del usuario');
      }
      
      const response = await api.get(`/clientes/${currentUser.id}/puntos`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al obtener puntos');
    }
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken() {
    return localStorage.getItem('authToken');
  },

  isAuthenticated() {
    return !!this.getToken();
  }
};