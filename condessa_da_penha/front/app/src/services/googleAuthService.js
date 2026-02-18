/**
 * Google Authentication Service
 * Componente SIMPLES - toda lógica está no backend
 * Frontend apenas: recebe token Google → envia para backend → salva JWT
 */

import apiClient from './apiClient';

class GoogleAuthService {
  /**
   * Envia token do Google para o backend validar e processar
   * @param {string} googleToken - Token recebido do Google
   * @returns {Promise<Object>} { access_token, user_data, profile_complete }
   */
  static async verifyGoogleToken(googleToken) {
    const response = await apiClient.post('/auth/google/verify', {
      google_token: googleToken,
    });

    const data = response.data;

    // Salvar JWT automaticamente
    if (data.access_token) {
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('usuarioEmail', data.email);
    }

    return data;
  }

  static logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('usuarioEmail');
  }
}

export default GoogleAuthService;

