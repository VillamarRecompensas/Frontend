// Mock service for testing - remove when API is ready
export const mockAuthService = {
  async login(credentials) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          token: 'mock-jwt-token',
          user: {
            id: 1,
            firstName: 'Bryan Hernandez',
            lastName: 'Raymundo',
            email: credentials.email,
            phone: '+1234567890',
            points: 30000
          }
        })
      }, 1000)
    })
  },

  async register(userData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          token: 'mock-jwt-token',
          user: {
            id: 1,
            firstName: userData.firstName,
            lastName: userData.lastName,
            email: userData.email,
            phone: userData.phone || '',
            points: 0
          }
        })
      }, 1000)
    })
  },

  async updateProfile(profileData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: 1,
          ...profileData,
          points: 30000
        })
      }, 1000)
    })
  }
}