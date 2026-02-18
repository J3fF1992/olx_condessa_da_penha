/**
 * AuthService - Serviço de autenticação
 * Gerencia login, logout e verificação de autenticação
 * 
 * Migrado para usar apiClient centralizado
 */

import axios from 'axios';
import { ENDPOINTS } from '../utils/constants';

class AuthService {
  /**
   * Verifica se o usuário está autenticado e se o token é válido
   * @returns {boolean} true se autenticado e token válido
   */
  static isAuthenticated() {
    const token = localStorage.getItem('access_token');
    
    // Verificar se token existe
    if (!token) {
      return false;
    }
    
    // Verificar se o token tem formato válido (JWT tem 3 partes separadas por ponto)
    const tokenParts = token.split('.');
    if (tokenParts.length !== 3) {
      this.logout();
      return false;
    }
    
    // Verificar expiração se houver expires_at
    const expiresAt = localStorage.getItem('expires_at');
    if (expiresAt) {
      const now = new Date().getTime();
      const expiresAtTime = parseInt(expiresAt, 10);
      
      if (!isNaN(expiresAtTime) && now >= expiresAtTime) {
        // Token expirado, limpar dados
        this.logout();
        return false;
      }
    }
    
    return true;
  }

  /**
   * Faz login e salva o token
   * @param {string} email 
   * @param {string} password 
   * @returns {Promise<Object>} Dados do token
   * @throws {Error} Se login falhar
   */
  static async login(email, password) {
    try {
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);

      // Usar axios (sem retry para login - evitar múltiplas tentativas com credenciais erradas)
      const response = await axios.post(ENDPOINTS.LOGIN, formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        timeout: 10000, // 10 segundos
      });

      const data = response.data;
      
      // Validar que recebemos o token
      if (!data.access_token) {
        throw new Error('Token não recebido do servidor');
      }
      
      // Salvar token e informações
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('usuarioEmail', email);
      
      // Salvar expires_at se fornecido
      if (data.expires_at) {
        localStorage.setItem('expires_at', data.expires_at.toString());
      } else if (data.expires_in) {
        // Calcular expires_at baseado em expires_in (segundos)
        const expiresAt = new Date().getTime() + (data.expires_in * 1000);
        localStorage.setItem('expires_at', expiresAt.toString());
      }
      
      return data;
    } catch (error) {
      // Em caso de erro, limpar qualquer dado parcialmente salvo
      this.logout();
      
      // Extrair mensagem amigável do erro
      const message = error.response?.data?.detail || error.message || 'Erro ao fazer login';
      const customError = new Error(message);
      customError.originalError = error;
      throw customError;
    }
  }

  /**
   * Faz logout e limpa todos os dados de autenticação
   */
  static logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('expires_at');
    localStorage.removeItem('usuarioEmail');
  }

  /**
   * Retorna o header de autorização para requisições
   * @returns {string|null} Header Authorization ou null se não autenticado
   */
  static getAuthorizationHeader() {
    if (!this.isAuthenticated()) {
      return null;
    }
    
    const token = localStorage.getItem('access_token');
    return token ? `Bearer ${token}` : null;
  }

  /**
   * Retorna o token atual (sem Bearer)
   * @returns {string|null} Token ou null se não autenticado
   */
  static getToken() {
    if (!this.isAuthenticated()) {
      return null;
    }
    
    return localStorage.getItem('access_token');
  }

  /**
   * Retorna o email do usuário logado
   * @returns {string|null} Email ou null se não autenticado
   */
  static getUserEmail() {
    return localStorage.getItem('usuarioEmail');
  }

  /**
   * Verifica se o token está próximo de expirar (últimos 5 minutos)
   * @returns {boolean} true se está próximo de expirar
   */
  static isTokenExpiringSoon() {
    const expiresAt = localStorage.getItem('expires_at');
    if (!expiresAt) {
      return false; // Se não tem expires_at, não podemos verificar
    }
    
    const now = new Date().getTime();
    const expiresAtTime = parseInt(expiresAt, 10);
    const fiveMinutes = 5 * 60 * 1000; // 5 minutos em milissegundos
    
    return (expiresAtTime - now) < fiveMinutes;
  }
}

export default AuthService;
