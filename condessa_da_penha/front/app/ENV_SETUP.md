# Configuração de Variáveis de Ambiente

Este projeto utiliza variáveis de ambiente para configurar as URLs das APIs e outras configurações.

## Como configurar

1. **Copie o arquivo `.env.example` para `.env`**:
   ```bash
   cp .env.example .env
   ```

2. **Edite o arquivo `.env`** com as URLs corretas do seu ambiente:

```env
# API URLs
# URLs das APIs do backend
VITE_AUTH_API_URL=http://localhost:8000
VITE_OLXIQUE_API_URL=http://localhost:3003
VITE_WEFOOD_API_URL=http://localhost:3003

# Environment
# Desenvolvimento: development
# Produção: production
VITE_ENV=development

# Frontend URL (para CORS e redirecionamentos)
VITE_FRONTEND_URL=http://localhost:5173
```

## Variáveis disponíveis

- `VITE_AUTH_API_URL`: URL da API de autenticação (padrão: http://localhost:8000)
- `VITE_OLXIQUE_API_URL`: URL da API do OLXique (padrão: http://localhost:3003)
- `VITE_WEFOOD_API_URL`: URL da API do WeFood (padrão: http://localhost:3003)
- `VITE_ENV`: Ambiente da aplicação (development/production)
- `VITE_FRONTEND_URL`: URL do frontend (para CORS)

## Importante

- ⚠️ **NUNCA** commite o arquivo `.env` no repositório
- ✅ O arquivo `.env.example` deve ser commitado como referência
- 🔄 Após alterar o `.env`, reinicie o servidor de desenvolvimento

## Uso no código

As variáveis são acessadas através do arquivo `src/utils/constants.js`:

```javascript
import { API_URLS, ENDPOINTS } from '../utils/constants';

// Usar endpoints pré-configurados
const response = await fetch(ENDPOINTS.ITEM_FAVORITE(itemId), {
  method: 'POST',
  headers: {
    'Authorization': AuthService.getAuthorizationHeader(),
  },
});
```
