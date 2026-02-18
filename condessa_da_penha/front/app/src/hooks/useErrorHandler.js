/**
 * useErrorHandler - Hook para tratamento centralizado de erros
 * 
 * Uso:
 * const { handleError } = useErrorHandler();
 * 
 * try {
 *   await fetchData();
 * } catch (error) {
 *   handleError(error, 'Erro ao buscar dados'); // mensagem customizada opcional
 * }
 */

import { useCallback } from 'react';
import { toast } from 'react-hot-toast';

export const useErrorHandler = () => {
  /**
   * Trata erro e mostra mensagem amigável
   * @param {Error} error - Objeto de erro
   * @param {string} fallbackMessage - Mensagem padrão caso erro não tenha mensagem
   * @param {Object} options - Opções adicionais
   * @param {boolean} options.silent - Se true, não mostra toast
   * @param {Function} options.onError - Callback adicional após tratar erro
   */
  const handleError = useCallback((error, fallbackMessage = 'Erro ao processar requisição', options = {}) => {
    const { silent = false, onError } = options;
    
    // Se já tem friendlyMessage (veio do apiClient), usar ela
    const message = error?.friendlyMessage 
      || error?.response?.data?.detail 
      || error?.response?.data?.message 
      || error?.message 
      || fallbackMessage;
    
    // Logar erro completo no console (útil para debug)
    if (process.env.NODE_ENV === 'development') {
      console.error('❌ Erro capturado:', {
        message,
        error,
        stack: error?.stack,
      });
    }
    
    // Mostrar toast se não for silent
    if (!silent) {
      toast.error(message);
    }
    
    // Callback adicional se fornecido
    if (onError && typeof onError === 'function') {
      onError(error, message);
    }
    
    return message;
  }, []);

  /**
   * Trata erro de validação (422) e extrai campos específicos
   * @param {Error} error - Erro de validação
   * @returns {Object} Objeto com campos e mensagens de erro
   */
  const handleValidationError = useCallback((error) => {
    const validationErrors = {};
    
    if (error?.response?.status === 422 && error?.response?.data?.detail) {
      const details = error.response.data.detail;
      
      if (Array.isArray(details)) {
        details.forEach((err) => {
          const field = err.loc?.[err.loc.length - 1]; // último elemento do loc é o campo
          validationErrors[field] = err.msg;
        });
      }
    }
    
    return validationErrors;
  }, []);

  /**
   * Wrapper async para executar ação com tratamento de erro automático
   * @param {Function} asyncFn - Função async a executar
   * @param {string} errorMessage - Mensagem de erro personalizada
   * @param {Object} options - Opções adicionais
   */
  const withErrorHandler = useCallback(async (asyncFn, errorMessage, options = {}) => {
    try {
      return await asyncFn();
    } catch (error) {
      handleError(error, errorMessage, options);
      throw error; // Re-throw para permitir tratamento adicional se necessário
    }
  }, [handleError]);

  return {
    handleError,
    handleValidationError,
    withErrorHandler,
  };
};
