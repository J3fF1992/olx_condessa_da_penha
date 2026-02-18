/**
 * useOLXiqueItems - Hook customizado para buscar anúncios do OLXique
 * Busca anúncios públicos da API e gerencia estado de loading/erro
 * 
 * Refatorado para usar apiClient centralizado
 */

import { useState, useEffect, useCallback } from 'react';
import { ENDPOINTS } from '../utils/constants';
import apiClient from '../services/apiClient';
import { useErrorHandler } from './useErrorHandler';

export function useOLXiqueItems(filters = {}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { handleError } = useErrorHandler();

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Construir query params conforme backend espera
      // Backend aceita: category, condition, min_price, max_price, search, sort, page, page_size
      const params = new URLSearchParams();
      
      if (filters.category) {
        params.append('category', filters.category);
      }
      if (filters.search) {
        params.append('search', filters.search);
      }
      if (filters.condition && filters.condition !== 'any') {
        params.append('condition', filters.condition);
      }
      if (filters.minPrice) {
        params.append('min_price', filters.minPrice);
      }
      if (filters.maxPrice) {
        params.append('max_price', filters.maxPrice);
      }
      // Backend usa 'sort' (não 'sortBy') e valores: 'recentes', 'preco_asc', 'preco_desc'
      if (filters.sortBy) {
        const sortMap = {
          'recent': 'recentes',
          'price_asc': 'preco_asc',
          'price_desc': 'preco_desc',
        };
        params.append('sort', sortMap[filters.sortBy] || 'recentes');
      }
      // Paginação (backend usa page e page_size)
      if (filters.page) {
        params.append('page', filters.page);
      }
      if (filters.pageSize || filters.limit) {
        params.append('page_size', filters.pageSize || filters.limit);
      }

      const queryString = params.toString();
      const url = queryString 
        ? `${ENDPOINTS.ITEMS}?${queryString}`
        : ENDPOINTS.ITEMS;

      // Usar apiClient com tratamento automático de erros e retry
      const response = await apiClient.get(url, {
        _skipErrorToast: filters.silent, // Não mostrar toast se silent=true
      });
      
      // Backend já retorna dados no formato correto (ItemResponse)
      // Apenas garantir que seja um array
      const itemsArray = Array.isArray(response.data) ? response.data : (response.data.items || []);
      
      // Mapear apenas campos necessários para compatibilidade com componentes
      const mappedItems = itemsArray.map(item => mapItemFromBackend(item));

      setItems(mappedItems);
    } catch (err) {
      const errorMessage = handleError(err, 'Erro ao carregar anúncios', { 
        silent: filters.silent 
      });
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [filters, handleError]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // Função para atualizar manualmente
  const refresh = useCallback(() => {
    fetchItems();
  }, [fetchItems]);

  return {
    items,
    loading,
    error,
    refresh,
  };
}

/**
 * Mapeia item do backend para compatibilidade com componentes do front
 * Backend já retorna dados normalizados (ItemResponse), apenas mapeamos campos
 * para garantir compatibilidade com componentes existentes
 */
function mapItemFromBackend(item) {
  // Backend retorna: title, price (float), image_path, images[], owner, etc.
  // Componentes esperam: name/title, priceNum, image, location, etc.
  
  const firstImage = item.images && item.images.length > 0 
    ? item.images[0].image_path 
    : item.image_path || '/image/olx-items/placeholder.jpg';
  
  return {
    // IDs e identificação
    id: item.id,
    
    // Título/Nome (backend retorna 'title')
    name: item.title,
    title: item.title,
    
    // Preço (backend retorna float)
    price: `R$ ${item.price.toFixed(2).replace('.', ',')}`, // Formatação para exibição
    priceNum: item.price, // Número para cálculos
    
    // Localização (backend retorna owner com bloco/apartamento)
    location: item.owner 
      ? `${item.owner.bloco || ''}${item.owner.apartamento ? `, Apt ${item.owner.apartamento}` : ''}`.trim() || 'Condomínio'
      : 'Condomínio',
    block: item.owner?.bloco || '',
    
    // Categoria e condição (backend retorna enums)
    category: item.category || '',
    condition: item.condition || 'usado',
    
    // Imagens (backend retorna image_path e images[])
    image: firstImage,
    image_path: item.image_path || firstImage,
    images: item.images || [],
    
    // Vendedor (backend retorna owner)
    sellerName: item.owner?.nome_completo || '',
    contact: item.contact_whatsapp || '',
    
    // Estados (backend já calcula)
    is_favorited: item.is_favorited || false,
    is_active: item.is_active !== undefined ? item.is_active : true,
    is_owner: item.is_owner || false,
    
    // Metadados
    description: item.description || '',
    views_count: item.views_count || 0,
    created_at: item.created_at,
    updated_at: item.updated_at || item.created_at,
    
    // Dados completos do backend (para uso futuro)
    _backendData: item,
  };
}

/**
 * Hook para buscar anúncios por categoria
 */
export function useOLXiqueItemsByCategory(category, limit = 5) {
  return useOLXiqueItems({
    category,
    pageSize: limit,
    sortBy: 'recent',
    silent: true, // Não mostrar erros em atualizações automáticas
  });
}

/**
 * Hook para buscar anúncios recentes
 */
export function useRecentItems(limit = 10) {
  return useOLXiqueItems({
    pageSize: limit,
    sortBy: 'recent',
    silent: true,
  });
}
