/**
 * Constants - Configurações e constantes da aplicação
 */

// URLs da API - Usar variáveis de ambiente em produção
// IMPORTANTE: Todas as APIs estão no mesmo backend (porta 3003)
export const API_URLS = {
  BASE: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3003',
  AUTH: import.meta.env.VITE_AUTH_API_URL || 'http://localhost:3003',
  OLXIQUE: import.meta.env.VITE_OLXIQUE_API_URL || 'http://localhost:3003',
  WEFOOD: import.meta.env.VITE_WEFOOD_API_URL || 'http://localhost:3003',
};

// Debug: Log das URLs configuradas (apenas em desenvolvimento)
if (import.meta.env.DEV) {
  console.log('🔧 API URLs configuradas:', {
    BASE: API_URLS.BASE,
    AUTH: API_URLS.AUTH,
    OLXIQUE: API_URLS.OLXIQUE,
    WEFOOD: API_URLS.WEFOOD,
  });
}

// Endpoints específicos
export const ENDPOINTS = {
  // Auth - Endpoints com prefixo /auth
  LOGIN: `${API_URLS.AUTH}/auth/login`,
  SIGNUP: `${API_URLS.AUTH}/auth/register`,
  
  // WeFood - Endpoints com prefixo /wefood (conforme backend)
  RESTAURANTS: `${API_URLS.WEFOOD}/wefood/restaurants`,
  RESTAURANT_CATEGORIES: `${API_URLS.WEFOOD}/wefood/restaurants/categories/all`,
  RESTAURANT_DETAIL: (id) => `${API_URLS.WEFOOD}/wefood/restaurants/${id}`,
  RESTAURANT_MENU: (id) => `${API_URLS.WEFOOD}/wefood/restaurants/${id}/menu`,
  
  // OLXique - Endpoints com prefixo /olxique (conforme backend)
  ITEMS: `${API_URLS.OLXIQUE}/olxique/items`, // Lista pública de anúncios
  ITEM_DETAIL: (id) => `${API_URLS.OLXIQUE}/olxique/items/${id}`,
  ITEM_FAVORITE: (id) => `${API_URLS.OLXIQUE}/olxique/items/${id}/favorite`,
  ITEM_PAUSE: (id) => `${API_URLS.OLXIQUE}/olxique/items/${id}/pause`,
  MY_FAVORITES: `${API_URLS.OLXIQUE}/olxique/items/my/favorites`,
  MY_ITEMS: `${API_URLS.OLXIQUE}/olxique/items/my/items`,
};

// LocalStorage keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_EMAIL: 'usuarioEmail',
  IS_LOGGED_IN: 'isLoggedIn',
  USER_DATA: 'userData',
};

// Rotas da aplicação
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  OLXIQUE: '/OLXique',
  OLXIQUE_NEW: '/OLXique/novo',
  OLXIQUE_PRODUCT: (id) => `/OLXique/produto/${id}`,
  OLXIQUE_MY_ADS: '/OLXique/meus-anuncios',
  OLXIQUE_FAVORITES: '/OLXique/favoritos',
  WEFOOD: '/WeFood',
  WEFOOD_RESTAURANT: (id) => `/WeFood/restaurant/${id}`,
  XUITTWER: '/Xuittwer',
  RECLAME_ALI: '/ReclameAli',
  INFORME: '/Informe',
  PRIVACY_POLICY: '/politica-de-privacidade',
};

// Configurações de paginação
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
};

// Configurações de upload
export const UPLOAD = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  MAX_IMAGES_PER_ITEM: 10,
};

// Mensagens de erro padrão
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Erro de conexão. Verifique sua internet e tente novamente.',
  UNAUTHORIZED: 'Sessão expirada. Por favor, faça login novamente.',
  NOT_FOUND: 'Recurso não encontrado.',
  SERVER_ERROR: 'Erro no servidor. Tente novamente mais tarde.',
  VALIDATION_ERROR: 'Por favor, verifique os dados informados.',
  GENERIC: 'Ocorreu um erro. Tente novamente.',
};

// Mensagens de sucesso
export const SUCCESS_MESSAGES = {
  LOGIN: 'Login realizado com sucesso!',
  LOGOUT: 'Logout realizado com sucesso!',
  ITEM_CREATED: 'Anúncio criado com sucesso!',
  ITEM_UPDATED: 'Anúncio atualizado com sucesso!',
  ITEM_DELETED: 'Anúncio removido com sucesso!',
  FAVORITE_ADDED: 'Adicionado aos favoritos!',
  FAVORITE_REMOVED: 'Removido dos favoritos!',
};

// Tempos (em milissegundos)
export const TIMEOUTS = {
  API_REQUEST: 30000, // 30 segundos
  TOAST_DURATION: 3000, // 3 segundos
  DEBOUNCE_SEARCH: 500, // 500ms
};

export default {
  API_URLS,
  ENDPOINTS,
  STORAGE_KEYS,
  ROUTES,
  PAGINATION,
  UPLOAD,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  TIMEOUTS,
};
