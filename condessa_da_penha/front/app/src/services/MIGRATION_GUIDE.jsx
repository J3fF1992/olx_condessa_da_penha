/**
 * GUIA DE MIGRAÇÃO - Cliente HTTP Centralizado
 * 
 * Este guia mostra como migrar código fetch() para o novo apiClient com retry e tratamento de erros.
 */

// ============================================
// ANTES (Fetch direto)
// ============================================

/*
import { ENDPOINTS } from '../utils/constants';
import { toast } from 'react-hot-toast';

function MyComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const fetchData = async () => {
    try {
      setLoading(true);
      
      const token = localStorage.getItem('access_token');
      const response = await fetch(ENDPOINTS.ITEMS, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Erro ao buscar dados');
      }
      
      const data = await response.json();
      setData(data);
    } catch (error) {
      console.error('Erro:', error);
      toast.error('Erro ao buscar dados');
    } finally {
      setLoading(false);
    }
  };
}
*/

// ============================================
// DEPOIS (ApiClient com hooks)
// ============================================

import { useState } from 'react';
import apiClient from '../services/apiClient';
import { useErrorHandler } from '../hooks/useErrorHandler';
import { useLoading } from '../hooks/useLoading';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ENDPOINTS } from '../utils/constants';

function MyComponent() {
  const [data, setData] = useState(null);
  const { loading, withLoading } = useLoading();
  const { handleError } = useErrorHandler();
  
  const fetchData = async () => {
    await withLoading(async () => {
      try {
        // apiClient já adiciona o Bearer token automaticamente via interceptor
        // apiClient já faz retry automaticamente em erros de rede
        // apiClient já mostra toast de erro automaticamente
        const response = await apiClient.get(ENDPOINTS.ITEMS);
        setData(response.data);
      } catch (error) {
        // Erro já foi tratado pelo interceptor (toast já foi mostrado)
        // Apenas tratar lógica local se necessário
        handleError(error, 'Erro ao buscar dados');
      }
    });
  };
  
  if (loading) return <LoadingSpinner />;
  
  return (
    <div>
      {/* Seu componente */}
    </div>
  );
}

// ============================================
// EXEMPLOS DE USO
// ============================================

// 1. GET simples (com toast automático de erro)
const fetchUsers = async () => {
  const response = await apiClient.get('/api/users');
  return response.data;
};

// 2. GET sem toast de erro (tratamento local)
import { apiClientSilent } from '../services/apiClient';

const fetchUsersSilent = async () => {
  try {
    const response = await apiClientSilent.get('/api/users');
    return response.data;
  } catch (error) {
    // Tratar erro localmente sem toast automático
    console.log('Erro silencioso:', error);
  }
};

// 3. POST com dados
const createUser = async (userData) => {
  const response = await apiClient.post('/api/users', userData);
  return response.data;
};

// 4. PUT/PATCH para atualizar
const updateUser = async (userId, updates) => {
  const response = await apiClient.patch(`/api/users/${userId}`, updates);
  return response.data;
};

// 5. DELETE
const deleteUser = async (userId) => {
  await apiClient.delete(`/api/users/${userId}`);
};

// 6. Com loading automático usando hook
const MyComponentWithHook = () => {
  const { loading, withLoading } = useLoading();
  const [users, setUsers] = useState([]);
  
  const loadUsers = async () => {
    await withLoading(async () => {
      const response = await apiClient.get('/api/users');
      setUsers(response.data);
    });
  };
  
  return loading ? <LoadingSpinner /> : <UserList users={users} />;
};

// 7. Múltiplas requisições em paralelo
const loadAllData = async () => {
  const [users, posts, comments] = await Promise.all([
    apiClient.get('/api/users'),
    apiClient.get('/api/posts'),
    apiClient.get('/api/comments'),
  ]);
  
  return {
    users: users.data,
    posts: posts.data,
    comments: comments.data,
  };
};

// 8. Com tratamento de erro personalizado
const fetchWithCustomError = async () => {
  const { handleError } = useErrorHandler();
  
  try {
    const response = await apiClient.get('/api/data');
    return response.data;
  } catch (error) {
    handleError(error, 'Ops! Não conseguimos carregar seus dados', {
      onError: (err, message) => {
        // Lógica adicional após erro
        console.log('Erro tratado:', message);
      },
    });
  }
};

// ============================================
// COMPONENTE COM TUDO INTEGRADO
// ============================================

function CompleteExample() {
  const [items, setItems] = useState([]);
  const { loading, withLoading } = useLoading();
  const { handleError } = useErrorHandler();
  
  const fetchItems = async () => {
    await withLoading(async () => {
      try {
        const response = await apiClient.get(ENDPOINTS.ITEMS);
        setItems(response.data);
      } catch (error) {
        handleError(error);
      }
    });
  };
  
  const createItem = async (itemData) => {
    await withLoading(async () => {
      try {
        const response = await apiClient.post(ENDPOINTS.ITEMS, itemData);
        setItems([...items, response.data]);
        toast.success('Item criado com sucesso!');
      } catch (error) {
        handleError(error, 'Erro ao criar item');
      }
    });
  };
  
  const deleteItem = async (itemId) => {
    await withLoading(async () => {
      try {
        await apiClient.delete(`${ENDPOINTS.ITEMS}/${itemId}`);
        setItems(items.filter(item => item.id !== itemId));
        toast.success('Item excluído!');
      } catch (error) {
        handleError(error, 'Erro ao excluir item');
      }
    });
  };
  
  if (loading) return <LoadingSpinner text="Carregando itens..." />;
  
  return (
    <div>
      {items.map(item => (
        <div key={item.id}>
          {item.name}
          <button onClick={() => deleteItem(item.id)}>Excluir</button>
        </div>
      ))}
      <button onClick={() => createItem({ name: 'Novo Item' })}>
        Criar Item
      </button>
    </div>
  );
}

// ============================================
// RESUMO DE BENEFÍCIOS
// ============================================

/*
✅ O que você GANHA:

1. Token Bearer automático (não precisa passar em cada requisição)
2. Retry automático em erros de rede (3 tentativas com backoff exponencial)
3. Toast de erro automático (pode desabilitar se quiser tratar localmente)
4. Tratamento de 401 automático (redireciona para login se sessão expirar)
5. Mensagens de erro amigáveis (traduzidas de status HTTP)
6. Loading states consistentes (via useLoading)
7. Menos código duplicado
8. Código mais limpo e manutenível

❌ O que você ELIMINA:

1. localStorage.getItem('access_token') em todo lugar
2. if (!response.ok) throw new Error() repetido
3. try/catch duplicado em todo componente
4. toast.error() espalhado
5. console.error() inconsistente
6. Lógica de retry manual
7. Tratamento de token expirado manual

📝 MIGRAÇÃO GRADUAL:

Não precisa migrar tudo de uma vez! O apiClient coexiste com fetch().
Migre componente por componente conforme necessário.

Priorize migrar primeiro:
1. Componentes com autenticação (Bearer token)
2. Componentes críticos (com retry)
3. Componentes com tratamento de erro inconsistente
*/

export default CompleteExample;
