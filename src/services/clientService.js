import api from './api';

export const clientService = {
  async getProfile(clientId) {
    try {
      const response = await api.get(`/clientes/${clientId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al obtener perfil del cliente');
    }
  },

  async updateProfile(clientId, profileData) {
    try {
      const response = await api.put(`/clientes/${clientId}`, profileData);
      const updatedUser = response.data;
      
      // Update localStorage with new user data
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      return updatedUser;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al actualizar perfil del cliente');
    }
  },

  async getPoints(clientId) {
    try {
      const response = await api.get(`/clientes/${clientId}/puntos`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al obtener puntos del cliente');
    }
  }
};