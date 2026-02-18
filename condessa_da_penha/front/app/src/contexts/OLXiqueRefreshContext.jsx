/**
 * OLXiqueRefreshContext - Context para gerenciar atualizações dos anúncios
 * Permite que atualizações na área do usuário sejam refletidas na home
 */

import React, { createContext, useContext, useState, useCallback } from 'react';

const OLXiqueRefreshContext = createContext();

export function OLXiqueRefreshProvider({ children }) {
  const [refreshKey, setRefreshKey] = useState(0);
  const [lastUpdate, setLastUpdate] = useState(Date.now());

  // Função para forçar atualização
  const triggerRefresh = useCallback(() => {
    setRefreshKey(prev => prev + 1);
    setLastUpdate(Date.now());
    
    // Disparar evento customizado para que outros componentes possam escutar
    window.dispatchEvent(new CustomEvent('olxique:refresh', {
      detail: { timestamp: Date.now() }
    }));
  }, []);

  const value = {
    refreshKey,
    lastUpdate,
    triggerRefresh,
  };

  return (
    <OLXiqueRefreshContext.Provider value={value}>
      {children}
    </OLXiqueRefreshContext.Provider>
  );
}

export function useOLXiqueRefresh() {
  const context = useContext(OLXiqueRefreshContext);
  if (!context) {
    throw new Error('useOLXiqueRefresh deve ser usado dentro de OLXiqueRefreshProvider');
  }
  return context;
}
