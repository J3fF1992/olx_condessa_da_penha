/**
 * API Client - Cliente HTTP centralizado com Axios
 * 
 * Features:
 * - Interceptors automáticos para Bearer Token
 * - Retry automático com backoff exponencial
 * - Tratamento de erros centralizado
 * - Refresh token automático (preparado para implementação futura)
 */

import axios from 'axios';
import { toast } from 'react-hot-toast';

// Configuração base
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3003',
  timeout: 30000, // 30 segundos
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Configuração de retry com backoff exponencial
 */
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 segundo inicial

/**
 * Verifica se erro é retryable (rede, timeout, 5xx)
 */
const isRetryableError = (error) => {
  if (!error.response) {
    // Erros de rede (sem resposta do servidor)
    return true;
  }
  
  const status = error.response.status;
  // Retry apenas em erros 5xx (servidor) e 408 (timeout)
  return status >= 500 || status === 408;
};

/**
 * Calcula delay com backoff exponencial
 */
const getRetryDelay = (retryCount) => {
  return RETRY_DELAY * Math.pow(2, retryCount);
};

/**
 * Sleep helper para retry delay
 */
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// REQUEST INTERCEPTOR
// ============================================
apiClient.interceptors.request.use(
  (config) => {
    // Adicionar token Bearer automaticamente se existir
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Inicializar contador de retry
    if (!config._retryCount) {
      config._retryCount = 0;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ============================================
// RESPONSE INTERCEPTOR
// ============================================
apiClient.interceptors.response.use(
  (response) => {
    // Sucesso - retornar resposta
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    // ============================================
    // RETRY LOGIC
    // ============================================
    if (
      isRetryableError(error) &&
      originalRequest._retryCount < MAX_RETRIES
    ) {
      originalRequest._retryCount += 1;
      const delay = getRetryDelay(originalRequest._retryCount);
      
      // Feedback visual opcional (apenas no último retry)
      if (originalRequest._retryCount === MAX_RETRIES) {
        toast.loading(`Tentando reconectar... (${originalRequest._retryCount}/${MAX_RETRIES})`, {
          id: 'retry-toast',
          duration: delay,
        });
      }
      
      await sleep(delay);
      return apiClient(originalRequest);
    }
    
    // ============================================
    // TOKEN EXPIRADO (401)
    // ============================================
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Limpar token inválido
      localStorage.removeItem('access_token');
      localStorage.removeItem('expires_at');
      localStorage.removeItem('usuarioEmail');
      
      // Redirecionar para login
      toast.error('Sessão expirada. Faça login novamente.');
      
      // Aguardar um pouco para o toast ser visto
      await sleep(1500);
      window.location.href = '/login';
      
      return Promise.reject(error);
    }
    
    // ============================================
    // TRATAMENTO DE ERROS CENTRALIZADO
    // ============================================
    toast.dismiss('retry-toast'); // Remover toast de retry se existir
    
    const errorMessage = getErrorMessage(error);
    
    // Não mostrar toast para erros que serão tratados localmente
    // (componentes podem optar por tratar o erro eles mesmos)
    if (!originalRequest._skipErrorToast) {
      toast.error(errorMessage);
    }
    
    // Adicionar mensagem amigável ao erro
    error.friendlyMessage = errorMessage;
    
    return Promise.reject(error);
  }
);

/**
 * Extrai mensagem de erro amigável do erro HTTP
 */
const getErrorMessage = (error) => {
  // Sem resposta (erro de rede)
  if (!error.response) {
    return 'Erro de conexão. Verifique sua internet e tente novamente.';
  }
  
  const { status, data } = error.response;
  
  // Mensagens específicas por status
  switch (status) {
    case 400:
      return data?.detail || data?.message || 'Dados inválidos. Verifique as informações.';
    case 401:
      return 'Não autenticado. Faça login novamente.';
    case 403:
      return 'Você não tem permissão para esta ação.';
    case 404:
      return 'Recurso não encontrado.';
    case 409:
      return data?.detail || 'Conflito. Este recurso já existe.';
    case 422:
      // Erros de validação do FastAPI
      if (data?.detail && Array.isArray(data.detail)) {
        const firstError = data.detail[0];
        return firstError.msg || 'Erro de validação.';
      }
      return data?.detail || 'Dados inválidos.';
    case 429:
      return 'Muitas requisições. Aguarde um momento.';
    case 500:
      return 'Erro no servidor. Tente novamente mais tarde.';
    case 503:
      return 'Serviço temporariamente indisponível.';
    default:
      return data?.detail || data?.message || 'Erro ao processar requisição.';
  }
};

/**
 * Helper: fazer requisição sem toast de erro (para tratamento local)
 */
export const apiClientSilent = {
  get: (url, config = {}) => 
    apiClient.get(url, { ...config, _skipErrorToast: true }),
  post: (url, data, config = {}) => 
    apiClient.post(url, data, { ...config, _skipErrorToast: true }),
  put: (url, data, config = {}) => 
    apiClient.put(url, data, { ...config, _skipErrorToast: true }),
  patch: (url, data, config = {}) => 
    apiClient.patch(url, data, { ...config, _skipErrorToast: true }),
  delete: (url, config = {}) => 
    apiClient.delete(url, { ...config, _skipErrorToast: true }),
};

export default apiClient;
