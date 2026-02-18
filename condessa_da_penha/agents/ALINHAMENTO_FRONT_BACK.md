# 🎯 Alinhamento Front-End e Back-End

## 📋 Resumo Executivo

Este documento define a **separação clara de responsabilidades** entre Front-End (React) e Back-End (FastAPI), garantindo que cada camada faça apenas o que é sua responsabilidade.

---

## ✅ CORREÇÕES APLICADAS

### 1. **Endpoints Corrigidos**

| Módulo | ❌ Antes | ✅ Agora |
|--------|---------|---------|
| OLXique | `/items` | `/olxique/items` |
| WeFood | `/restaurants` | `/wefood/restaurants` |
| Auth | `/login` | `/auth/login` |

**Arquivo:** `src/utils/constants.js`

---

### 2. **Normalização Simplificada**

**Antes:** Front fazia normalização complexa de dados  
**Agora:** Front apenas mapeia campos para compatibilidade, confia nos dados do backend

**Arquivo:** `src/hooks/useOLXiqueItems.js`

---

### 3. **Filtros Movidos para Backend**

**Antes:** Front filtrava dados localmente  
**Agora:** Front envia filtros como query params, backend retorna dados já filtrados

**Query params suportados:**
- `category` - Categoria (enum do backend)
- `condition` - Condição (novo, usado, etc.)
- `min_price` / `max_price` - Faixa de preço
- `search` - Busca textual
- `sort` - Ordenação (recentes, preco_asc, preco_desc)
- `page` / `page_size` - Paginação

---

## 🏗️ ARQUITETURA

### Backend (FastAPI) - Porta 3003

```
/api
├── /auth
│   ├── POST /login
│   └── POST /register
│
├── /olxique
│   ├── GET    /items?category=...&search=...
│   ├── GET    /items/{id}
│   ├── POST   /items
│   ├── PATCH  /items/{id}
│   ├── PUT    /items/{id}/pause
│   ├── POST   /items/{id}/favorite
│   ├── GET    /items/my/items
│   ├── GET    /items/my/favorites
│   └── DELETE /items/{id}
│
└── /wefood
    ├── GET /restaurants
    ├── GET /restaurants/{id}
    ├── GET /restaurants/{id}/menu
    └── GET /restaurants/categories/all
```

### Frontend (React) - Porta 5173

```
/src
├── /hooks
│   └── useOLXiqueItems.js    → Busca dados da API
│
├── /services
│   └── authService.js         → Gerencia autenticação
│
├── /utils
│   └── constants.js           → Endpoints e configurações
│
└── /components
    └── /olxique
        └── OLXiqueHomePage.jsx → Consome API e exibe dados
```

---

## 🔄 FLUXO DE DADOS

### 1. Busca de Anúncios

```
Frontend (React)
  ↓ Envia query params
Backend (FastAPI)
  ↓ Filtra no banco de dados
  ↓ Ordena resultados
  ↓ Retorna ItemResponse[]
Frontend (React)
  ↓ Mapeia para compatibilidade
  ↓ Exibe em componentes
```

### 2. Criação de Anúncio

```
Frontend (React)
  ↓ Coleta dados do formulário
  ↓ Validação básica (UX)
  ↓ Envia FormData para backend
Backend (FastAPI)
  ↓ Validação de negócio
  ↓ Processa upload de imagens
  ↓ Salva no banco
  ↓ Retorna ItemResponse
Frontend (React)
  ↓ Dispara atualização na home
  ↓ Redireciona para detalhes
```

---

## 📝 CHECKLIST DE RESPONSABILIDADES

### ✅ Backend DEVE Fazer

- [x] Definir todos os endpoints da API
- [x] Implementar filtros, paginação e ordenação
- [x] Validar dados de entrada (Pydantic)
- [x] Retornar dados no formato correto (schemas)
- [x] Aplicar regras de negócio (ex: apenas itens ativos)
- [x] Calcular campos derivados (is_favorited, is_owner)
- [x] Processar uploads de arquivos
- [x] Gerenciar autenticação e autorização

### ✅ Frontend DEVE Fazer

- [x] Consumir endpoints da API
- [x] Enviar dados no formato esperado pelo backend
- [x] Exibir dados recebidos do backend
- [x] Gerencia estado da UI (loading, erros)
- [x] Validação básica de UX (feedback visual)
- [x] Formatação visual (preços, datas)
- [x] Navegação e roteamento
- [x] Gerenciamento de estado local (formulários, modais)

### ❌ Frontend NÃO DEVE Fazer

- [x] Filtrar dados que já vêm filtrados
- [x] Normalizar dados além do necessário
- [x] Implementar lógica de negócio complexa
- [x] Validar regras de negócio (apenas UX)
- [x] Processar uploads (apenas enviar)

---

## 🧪 TESTES RECOMENDADOS

### Backend
```bash
# Testar endpoints
curl http://localhost:3003/olxique/items?category=moveis&sort=recentes
curl http://localhost:3003/olxique/items?search=sofá&min_price=100&max_price=1000
```

### Frontend
1. Verificar se busca funciona
2. Testar filtros por categoria
3. Validar ordenação
4. Confirmar paginação

---

## 📚 DOCUMENTAÇÃO

- **Responsabilidades:** `RESPONSABILIDADES_FRONT_BACK.md`
- **Correções:** `CORRECOES_APLICADAS.md`
- **Setup:** `ENV_SETUP.md`

---

## 🎯 PRINCÍPIOS

1. **Backend é fonte da verdade** - Sempre confiar nas respostas
2. **Front é "burro"** - Apenas exibe o que recebe
3. **Validação dupla OK** - Front (UX) + Backend (Negócio)
4. **Filtros no backend** - Front apenas envia parâmetros
5. **Normalização no backend** - Front recebe dados prontos

---

**Última atualização:** Janeiro 2025  
**Status:** ✅ Alinhado e funcional
