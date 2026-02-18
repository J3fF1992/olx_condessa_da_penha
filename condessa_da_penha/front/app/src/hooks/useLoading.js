/**
 * useLoading - Hook para gerenciar estado de loading
 * 
 * Uso:
 * const { loading, startLoading, stopLoading, withLoading } = useLoading();
 * 
 * // Modo manual
 * startLoading();
 * await fetchData();
 * stopLoading();
 * 
 * // Modo automático
 * await withLoading(async () => {
 *   await fetchData();
 * });
 */

import { useState, useCallback } from 'react';

export const useLoading = (initialState = false) => {
  const [loading, setLoading] = useState(initialState);
  const [loadingCount, setLoadingCount] = useState(0);

  const startLoading = useCallback(() => {
    setLoadingCount((prev) => prev + 1);
    setLoading(true);
  }, []);

  const stopLoading = useCallback(() => {
    setLoadingCount((prev) => {
      const newCount = Math.max(0, prev - 1);
      if (newCount === 0) {
        setLoading(false);
      }
      return newCount;
    });
  }, []);

  /**
   * Wrapper que executa função async com loading automático
   */
  const withLoading = useCallback(async (asyncFn) => {
    startLoading();
    try {
      const result = await asyncFn();
      return result;
    } finally {
      stopLoading();
    }
  }, [startLoading, stopLoading]);

  return {
    loading,
    startLoading,
    stopLoading,
    withLoading,
  };
};
