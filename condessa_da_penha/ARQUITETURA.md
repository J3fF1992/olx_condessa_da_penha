# 🏗️ Arquitetura da Plataforma Condessa da Penha

**Versão**: 1.0  
**Data**: 17 de Fevereiro de 2026  
**Status**: ✅ Production Ready

---

## 📑 Índice

1. [Visão Geral da Arquitetura](#visão-geral-da-arquitetura)
2. [Diagrama de Componentes](#diagrama-de-componentes)
3. [Fluxo de Dados](#fluxo-de-dados)
4. [Endpoints Completos](#endpoints-completos)
5. [Modelos de Dados](#modelos-de-dados)
6. [Autenticação e Autorização](#autenticação-e-autorização)
7. [Chamadas HTTP (Frontend → Backend)](#chamadas-http-frontend--backend)
8. [Segurança](#segurança)
9. [Performance e Caching](#performance-e-caching)

---

## 🎯 Visão Geral da Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                 FRONTEND (React + Vite)                      │
│                    http://localhost:5173                     │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Components        Hooks          Services             │ │
│  │  ├─ LoginPage      ├─ useOLXique  ├─ apiClient      │ │
│  │  ├─ CreateAdPage   ├─ useLoading  ├─ authService     │ │
│  │  ├─ ProductDetail  ├─ useError    └─ ...             │ │
│  │  ├─ WeFoodPage     └─ ...                             │ │
│  │  └─ ...                                                │ │
│  └────────────────────────────────────────────────────────┘ │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP REST API
                         │ Axios + Retry + Auth
                         │
┌────────────────────────▼────────────────────────────────────┐
│                BACKEND (FastAPI)                             │
│                http://localhost:3033                         │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Routes & Middlewares                                  │ │
│  ├─────────────────────────────────────────────────────┤ │
│  │  /api/v1/auth           - Autenticação               │ │
│  │  /api/v1/users          - Usuários e Perfil          │ │
│  │  /api/v1/items          - OLXique (Marketplace)      │ │
│  │  /api/v1/wefood         - WeFood (Delivery)          │ │
│  │  /health                - Status                      │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Services Layer                                        │ │
│  │  ├─ JWT Security        ├─ CRUD Operations            │ │
│  │  ├─ Password Hashing    ├─ File Upload               │ │
│  │  ├─ Rate Limiting       └─ Validations               │ │
│  │  └─                                                    │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Database Layer (SQLAlchemy ORM)                       │ │
│  │  ├─ Models             ├─ Relationships              │ │
│  │  ├─ Migrations         └─ Indexes                    │ │
│  │  └─                                                    │ │
│  └────────────────────────────────────────────────────────┘ │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│            PostgreSQL Database                               │
│            localhost:5432 / prod-db                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Tables:                                               │ │
│  │  ├─ users            ├─ items                          │ │
│  │  ├─ restaurants       ├─ orders                        │ │
│  │  ├─ menu_items       ├─ favorites                      │ │
│  │  └─ images                                            │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 Diagrama de Componentes

### Frontend - Estrutura de Componentes

```
App.jsx
├── Layout
│   ├── Header / NavBar
│   └── Footer
├── Routes
│   ├── PublicRoutes
│   │   ├── LoginPage
│   │   ├── SignupPage
│   │   └── HomePage
│   └── ProtectedRoutes
│       ├── OLXique Module
│       │   ├── OLXiquePage
│       │   │   ├── ProductCard (com favoritar)
│       │   │   └── FilterBar
│       │   ├── CreateAdPage (com upload imagens)
│       │   ├── MyAdsPage (gerenciar anúncios)
│       │   ├── ProductDetailPage
│       │   └── FavoritesPage
│       ├── WeFood Module
│       │   ├── WeFoodPage
│       │   ├── RestaurantDetailPage
│       │   └── CartPage
│       └── Profile Module
│           └── ProfilePage
└── Contexts
    ├── AuthContext
    ├── CartContext
    └── OLXiqueRefreshContext
```

### Backend - Estrutura de Rotas

```
/api/v1
├── /auth
│   ├── POST   /login              → Login
│   ├── POST   /register           → Criar conta
│   ├── POST   /logout             → Logout
│   ├── POST   /refresh            → Renovar token
│   └── GET    /me                 → Dados autenticado
│
├── /users
│   ├── GET    /me                 → Meu perfil
│   ├── PUT    /me                 → Atualizar perfil
│   ├── POST   /me/foto-perfil     → Upload foto
│   └── GET    /{id}               → Perfil público
│
├── /items (OLXique)
│   ├── GET    /                   → Listar (com filtros)
│   ├── POST   /                   → Criar anúncio
│   ├── GET    /{id}               → Detalhe do item
│   ├── PUT    /{id}               → Editar anúncio
│   ├── DELETE /{id}               → Deletar anúncio
│   ├── POST   /{id}/favorites     → Favoritar
│   ├── DELETE /{id}/favorites     → Desfavoritar
│   ├── GET    /user/my-items      → Meus anúncios
│   ├── PATCH  /{id}/pause         → Pausar/ativar
│   └── GET    /favorites          → Meus favoritos
│
└── /wefood
    ├── GET    /restaurants        → Listar restaurantes
    ├── GET    /restaurants/{id}   → Detalhe restaurante
    ├── GET    /restaurants/{id}/menu → Menu
    ├── GET    /categories         → Categorias de comida
    ├── POST   /orders             → Criar pedido
    ├── GET    /orders/{id}        → Detalhe pedido
    └── GET    /my-orders          → Meus pedidos
```

---

## 🔄 Fluxo de Dados

### 1. Fluxo de Login

```
┌─────────────┐
│   Usuario   │
│   Insere    │
│   Email +   │  1. Email + Senha
│   Senha     │
└──────┬──────┘
       │
       ▼
┌────────────────────┐
│   LoginPage.jsx    │  2. Valida campo
│   (React)          │     Zod validation
└──────┬─────────────┘
       │
       ▼  3. POST /api/v1/auth/login
┌────────────────────────────┐
│   apiClient.post()         │  4. Axios request
│   + retry automático       │     com interceptor
└──────┬─────────────────────┘
       │
       ▼  5. HTTP POST
┌────────────────────────────────┐
│   FastAPI Backend              │
│   POST /api/v1/auth/login      │  6. Valida credenciais
│                                │     Hash senha com bcrypt
│                                │     Gera JWT token
└──────┬─────────────────────────┘
       │
       ▼  7. Response: { access_token, expires_in }
┌────────────────────────┐
│   localStorage         │  8. Salva token
│   - access_token       │     e info usuario
│   - expires_at         │
│   - usuarioEmail       │
└──────┬─────────────────┘
       │
       ▼  9. Redireciona
    HomePage (autenticado)

┌─────┬──────────────────────┬──────┐
│     │ Próximas requisições │      │
└─────┼──────────────────────┼──────┘
      │
      ▼ 10. Interceptor Axios adiciona
    Authorization: Bearer {token}
```

### 2. Fluxo de Criar Anúncio (OLXique)

```
Usuario
   │
   ▼
CreateAdPage (React)
   ├─ Form com React Hook Form + Zod
   ├─ ImageUploader (múltiplas imagens)
   └─ Valida tudo antes de enviar
   │
   ▼ useLoading() inicia
   │ useErrorHandler() setup
   │
   ▼ FormData multipart
POST /api/v1/items
   │
   ├─ Headers: Authorization: Bearer {token}
   └─ Body: { title, price, description, images[], category }
   │
   ▼ Backend
   ├─ Valida JWT (middlware)
   ├─ Verifica permissões (usuário autenticado)
   ├─ Salva imagens em /uploads
   ├─ Insere registro em banco (items table)
   └─ Valida dados com Pydantic schema
   │
   ▼ Response: 201 Created
   { id, title, price, image_path, is_active, created_at }
   │
   ▼ Frontend
   ├─ useLoading() termina
   ├─ Toast success
   ├─ Redireciona para MyAdsPage
   └─ Refresh lista de anúncios (OLXiqueRefreshContext)
```

### 3. Fluxo de Favoritar Item

```
Usuario clica ⭐
   │
   ▼
ProductCard.jsx
   │ onclick={handleFavorite}
   │
   ▼ Verifica se autenticado
   │  (AuthContext)
   │
   ▼ POST /api/v1/items/{id}/favorites
   │  (ou DELETE se já favoritado)
   │  Headers: Authorization: Bearer {token}
   │
   ▼ Backend
   ├─ Valida JWT
   ├─ Verifica se item existe
   ├─ Cria/deleta record na tabela favorites
   └─ Response: 200 OK ou 201 Created
   │
   ▼ Frontend
   ├─ Atualiza estado local (is_favorited)
   ├─ Toast "Favoritado!" ou "Removido de favoritos"
   └─ Icon {⭐} muda de preenchimento
```

### 4. Fluxo de Listar Itens com Filtros

```
Usuario entra em OLXiquePage
   │
   ▼ useOLXiqueItems(filters) ativa
   │
   ├─ setLoading(true)
   ├─ setError(null)
   │
   ▼ Monta query string:
   GET /api/v1/items?category=eletronicos&search=smartphone&sort=recentes&page=1&page_size=20
   │
   ├─ Headers: Authorization: Bearer {token} (se autenticado)
   └─ Sem body (GET request)
   │
   ▼ Backend apiClient + retry
   │ Se retorna 5xx → retry 3x com backoff exponencial
   │
   ▼ Backend FastAPI
   ├─ Filtra por category, search, sort
   ├─ Pagina resultado (20 por página)
   ├─ Calcula is_favorited (se autenticado)
   └─ Response: [{ ItemResponse }, ...]
   │
   ▼ Frontend
   ├─ mapItemFromBackend() - formata dados
   ├─ setItems(mappedItems)
   ├─ setLoading(false)
   │
   ▼ Renderiza
   └─ ProductCard[] com dados formatados
```

---

## 🌐 Endpoints Completos

### 🔐 Autenticação (`/api/v1/auth`)

#### POST `/login`
```
Requisição:
  Content-Type: application/x-www-form-urlencoded
  Body: {
    "username": "user@example.com",
    "password": "senha123"
  }

Resposta (200 OK):
  {
    "access_token": "eyJhbGc...",
    "token_type": "bearer",
    "expires_in": 1800,
    "expires_at": 1708088400000
  }

Erros:
  401 Unauthorized: Credenciais inválidas
  422 Unprocessable Entity: Validação falhou
```

#### POST `/register`
```
Requisição:
  Content-Type: application/json
  Body: {
    "email": "novo@example.com",
    "password": "senha123",
    "nome_completo": "João Silva",
    "bloco": "A",
    "apartamento": "101"
  }

Resposta (201 Created):
  {
    "id": "uuid",
    "email": "novo@example.com",
    "nome_completo": "João Silva",
    "access_token": "eyJhbGc...",
    "token_type": "bearer"
  }

Erros:
  400 Bad Request: Email já existe
  422 Unprocessable Entity: Validação falhou
```

#### POST `/logout`
```
Requisição:
  Authorization: Bearer {access_token}
  Content-Type: application/json

Resposta (200 OK):
  { "message": "Logout realizado com sucesso" }

Erros:
  401 Unauthorized: Token inválido/expirado
```

#### GET `/me`
```
Requisição:
  Authorization: Bearer {access_token}

Resposta (200 OK):
  {
    "id": "uuid",
    "email": "user@example.com",
    "nome_completo": "João Silva",
    "bloco": "A",
    "apartamento": "101",
    "foto_perfil": "/uploads/perfil/uuid.jpg",
    "created_at": "2026-02-10T10:00:00Z"
  }

Erros:
  401 Unauthorized: Token inválido/expirado
```

### 👥 Usuários (`/api/v1/users`)

#### GET `/me`
```
Requisição:
  Authorization: Bearer {access_token}

Resposta (200 OK): Dados do usuário autenticado
```

#### PUT `/me`
```
Requisição:
  Authorization: Bearer {access_token}
  Content-Type: application/json
  Body: {
    "nome_completo": "novo nome",
    "bloco": "B",
    "apartamento": "202"
  }

Resposta (200 OK): Usuário atualizado
```

#### POST `/me/foto-perfil`
```
Requisição:
  Authorization: Bearer {access_token}
  Content-Type: multipart/form-data
  Body: { "file": <arquivo jpg/png> }

Resposta (200 OK):
  {
    "foto_perfil": "/uploads/perfil/uuid.jpg",
    "message": "Foto de perfil atualizada"
  }

Erros:
  400 Bad Request: Arquivo inválido
  413 Payload Too Large: Arquivo > 5MB
```

#### GET `/{user_id}`
```
Requisição:
  Authorization: Bearer {access_token} (opcional)

Resposta (200 OK):
  {
    "id": "uuid",
    "nome_completo": "João Silva",
    "bloco": "A",
    "apartamento": "101",
    "foto_perfil": "/uploads/perfil/uuid.jpg",
    "items_count": 5,
    "member_since": "2026-02-10"
  }

Erros:
  404 Not Found: Usuário não existe
```

### 🛒 OLXique - Items (`/api/v1/items`)

#### GET `/`
```
Requisição:
  Query Params:
    - category: string (eletronicos, roupas, etc)
    - search: string (busca por título/descrição)
    - condition: string (novo, usado, seminovo)
    - min_price: number
    - max_price: number
    - sort: string (recentes, preco_asc, preco_desc)
    - page: number (default: 1)
    - page_size: number (default: 20)

Exemplo:
  GET /api/v1/items?category=eletronicos&search=iphone&sort=preco_desc&page=1

Resposta (200 OK):
  {
    "items": [
      {
        "id": "uuid",
        "title": "iPhone 13 Pro",
        "description": "Excelente estado",
        "price": 3500.00,
        "category": "eletronicos",
        "condition": "usado",
        "image_path": "/uploads/items/uuid.jpg",
        "images": [
          { "id": "uuid", "image_path": "/uploads/items/uuid.jpg" }
        ],
        "owner": {
          "id": "uuid",
          "nome_completo": "João Silva",
          "bloco": "A",
          "apartamento": "101"
        },
        "is_favorited": true,
        "is_active": true,
        "views_count": 15,
        "created_at": "2026-02-15T10:00:00Z"
      }
    ],
    "total": 45,
    "page": 1,
    "page_size": 20,
    "total_pages": 3
  }
```

#### POST `/`
```
Requisição:
  Authorization: Bearer {access_token}
  Content-Type: multipart/form-data
  Body: {
    "title": "iPhone 13 Pro",
    "description": "Excelente estado",
    "price": 3500.00,
    "category": "eletronicos",
    "condition": "usado",
    "images": [<file1>, <file2>, ...]
  }

Resposta (201 Created):
  {
    "id": "uuid",
    "title": "iPhone 13 Pro",
    "price": 3500.00,
    "image_path": "/uploads/items/uuid.jpg",
    "is_active": true,
    "created_at": "2026-02-15T10:00:00Z"
  }

Erros:
  400 Bad Request: Dados inválidos
  401 Unauthorized: Não autenticado
  413 Payload Too Large: Imagem > 10MB
```

#### GET `/{item_id}`
```
Requisição:
  Authorization: Bearer {access_token} (opcional)

Resposta (200 OK): Item detalhado com todos os campos

Erros:
  404 Not Found: Item não existe
```

#### PUT `/{item_id}`
```
Requisição:
  Authorization: Bearer {access_token}
  Content-Type: multipart/form-data
  Body: {
    "title": "novo título",
    "price": 3000.00,
    "description": "...",
    "images": [arquivos atualizados opcionais]
  }

Resposta (200 OK): Item atualizado

Erros:
  401 Unauthorized: Não é o proprietário
  404 Not Found: Item não existe
```

#### DELETE `/{item_id}`
```
Requisição:
  Authorization: Bearer {access_token}

Resposta (204 No Content): Item deletado

Erros:
  401 Unauthorized: Não é o proprietário
  404 Not Found: Item não existe
```

#### POST `/{item_id}/favorites`
```
Requisição:
  Authorization: Bearer {access_token}

Resposta (201 Created):
  { "message": "Item favoritado" }

Erros:
  401 Unauthorized: Não autenticado
  404 Not Found: Item não existe
```

#### DELETE `/{item_id}/favorites`
```
Requisição:
  Authorization: Bearer {access_token}

Resposta (204 No Content): Removido de favoritos

Erros:
  401 Unauthorized: Não autenticado
  404 Not Found: Item não existe
```

#### GET `/user/my-items`
```
Requisição:
  Authorization: Bearer {access_token}
  Query Params:
    - status: string (ativo, pausado, todos)
    - sort: string (recentes, preco_asc, preco_desc)
    - page: number

Resposta (200 OK): Lista de itens do usuário

Erros:
  401 Unauthorized: Não autenticado
```

#### PATCH `/{item_id}/pause`
```
Requisição:
  Authorization: Bearer {access_token}
  Query Params:
    - is_active: boolean (true para ativar, false para pausar)

Exemplo:
  PATCH /api/v1/items/uuid?is_active=false

Resposta (200 OK):
  { "id": "uuid", "is_active": false }

Erros:
  401 Unauthorized: Não é o proprietário
```

#### GET `/favorites`
```
Requisição:
  Authorization: Bearer {access_token}
  Query Params:
    - page: number
    - page_size: number

Resposta (200 OK): Lista de items favoritados

Erros:
  401 Unauthorized: Não autenticado
```

### 🍕 WeFood (`/api/v1/wefood`)

#### GET `/restaurants`
```
Requisição:
  Query Params:
    - category: string
    - search: string
    - page: number

Resposta (200 OK):
  {
    "restaurants": [
      {
        "id": "uuid",
        "name": "Pizzaria XYZ",
        "category": "pizzaria",
        "address": "Rua 1, 100",
        "rating": 4.5,
        "delivery_time": 30,
        "delivery_fee": 5.00,
        "image": "/uploads/restaurants/uuid.jpg"
      }
    ],
    "total": 50,
    "page": 1
  }
```

#### GET `/restaurants/{restaurant_id}`
```
Requisição: (sem autenticação)

Resposta (200 OK):
  {
    "id": "uuid",
    "name": "Pizzaria XYZ",
    "category": "pizzaria",
    "description": "...",
    "address": "Rua 1, 100",
    "phone": "(11) 3000-0000",
    "rating": 4.5,
    "delivery_time": 30,
    "delivery_fee": 5.00,
    "image": "/uploads/restaurants/uuid.jpg",
    "menu": [...]
  }
```

#### GET `/restaurants/{restaurant_id}/menu`
```
Requisição:

Resposta (200 OK):
  {
    "menu": [
      {
        "id": "uuid",
        "name": "Pizza Margherita",
        "description": "...",
        "price": 45.00,
        "image": "/uploads/menu_items/uuid.jpg",
        "category": "pizzas"
      }
    ]
  }
```

#### GET `/categories`
```
Requisição:

Resposta (200 OK):
  {
    "categories": [
      { "id": "1", "name": "Pizzaria" },
      { "id": "2", "name": "Sushi" },
      { "id": "3", "name": "Hamburgueria" }
    ]
  }
```

#### POST `/orders`
```
Requisição:
  Authorization: Bearer {access_token}
  Content-Type: application/json
  Body: {
    "restaurant_id": "uuid",
    "items": [
      { "menu_item_id": "uuid", "quantity": 2 }
    ],
    "notes": "Sem cebola",
    "delivery_address": "..."
  }

Resposta (201 Created):
  {
    "id": "uuid",
    "restaurant_id": "uuid",
    "total": 95.00,
    "delivery_fee": 5.00,
    "status": "confirmado",
    "created_at": "2026-02-15T10:00:00Z"
  }
```

### 🏥 Health

#### GET `/health`
```
Requisição:

Resposta (200 OK):
  {
    "status": "ok",
    "database": "connected",
    "timestamp": "2026-02-15T10:00:00Z"
  }
```

---

## 🗄️ Modelos de Dados

### User Model
```python
class User(Base):
    __tablename__ = "users"
    
    id: UUID = Column(UUID(as_uuid=True), primary_key=True)
    email: str = Column(String(255), unique=True, index=True)
    password_hash: str = Column(String(255))
    nome_completo: str = Column(String(255))
    bloco: str = Column(String(10), nullable=True)
    apartamento: str = Column(String(10), nullable=True)
    foto_perfil: str = Column(String(500), nullable=True)
    is_active: bool = Column(Boolean, default=True)
    created_at: datetime = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    items = relationship("Item", back_populates="owner")
    favorites = relationship("Favorite", back_populates="user")
    orders = relationship("Order", back_populates="user")
```

### Item Model
```python
class Item(Base):
    __tablename__ = "items"
    
    id: UUID = Column(UUID(as_uuid=True), primary_key=True)
    user_id: UUID = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    title: str = Column(String(255), index=True)
    description: str = Column(Text)
    price: float = Column(Float)
    category: str = Column(String(50), index=True)
    condition: str = Column(String(20))  # novo, usado, seminovo
    image_path: str = Column(String(500))
    is_active: bool = Column(Boolean, default=True)
    views_count: int = Column(Integer, default=0)
    created_at: datetime = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    owner = relationship("User", back_populates="items")
    images = relationship("ItemImage", back_populates="item")
    favorites = relationship("Favorite", back_populates="item")
```

### ItemImage Model
```python
class ItemImage(Base):
    __tablename__ = "item_images"
    
    id: UUID = Column(UUID(as_uuid=True), primary_key=True)
    item_id: UUID = Column(UUID(as_uuid=True), ForeignKey("items.id"))
    image_path: str = Column(String(500))
    created_at: datetime = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    item = relationship("Item", back_populates="images")
```

### Favorite Model
```python
class Favorite(Base):
    __tablename__ = "favorites"
    
    id: UUID = Column(UUID(as_uuid=True), primary_key=True)
    user_id: UUID = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    item_id: UUID = Column(UUID(as_uuid=True), ForeignKey("items.id"))
    created_at: datetime = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship("User", back_populates="favorites")
    item = relationship("Item", back_populates="favorites")
    
    # Índice único para evitar duplicas
    __table_args__ = (UniqueConstraint('user_id', 'item_id'),)
```

---

## 🔐 Autenticação e Autorização

### JWT Bearer Token Flow

```
1. Login: Usuario submete email + senha
   ↓
2. Backend valida credenciais
   ├─ Query user por email
   ├─ Compare senha com hash (bcrypt)
   └─ Se invalid → 401 Unauthorized
   ↓
3. Gera JWT token
   ├─ Payload: { sub: user_id, exp: agora + 30 min }
   ├─ Sign com SECRET_KEY (HS256)
   └─ Retorna access_token + expires_in
   ↓
4. Frontend salva em localStorage
   ├─ access_token
   ├─ usuarioEmail
   └─ expires_at
   ↓
5. Requisições futuras
   ├─ Interceptor Axios adiciona header
   ├─ Authorization: Bearer {access_token}
   └─ Backend valida JWT no middleware
   ↓
6. Se token expirado (401)
   ├─ Frontend limpa localStorage
   ├─ Redireciona para /login
   └─ Usuario faz login novamente
```

### Autorização por Recurso

```
GET  /api/v1/items (público)
├─ Sem autenticação
└─ Retorna todos os items (ou cálculo is_favorited = false se não auth)

POST /api/v1/items (privado)
├─ Requer token válido
├─ Verifica: request.user_id
└─ Cria item com user_id do proprietário

PUT  /api/v1/items/{id} (privado - proprietário)
├─ Requer token válido
├─ Verifica: item.user_id == request.user_id
└─ Se falha → 403 Forbidden

DELETE /api/v1/items/{id}/favorites (privado)
├─ Requer token válido
└─ Deleta apenas favorites do user autenticado
```

---

## 🌐 Chamadas HTTP (Frontend → Backend)

### Padrão de Requisição com apiClient

```javascript
// ✅ Uso Recomendado (com retry, token automático, toast)
import apiClient from '../services/apiClient';

const response = await apiClient.get('/api/v1/items');
// Token adicionado automaticamente
// Retry em caso de erro de rede (3x)
// Toast de erro automático mostrado

// ✅ Sem toast automático (tratamento local)
import { apiClientSilent } from '../services/apiClient';

try {
  const response = await apiClientSilent.get('/api/v1/items');
} catch (error) {
  // Tratar erro manualmente
}
```

### Mapa de Requisições Atuais

#### Login & Auth
```
POST /api/v1/auth/login
  ← LoginPage.jsx
  → localStorage (access_token)

GET /api/v1/auth/me
  ← App.jsx (verificar autenticado)
  → AuthContext
```

#### OLXique
```
GET /api/v1/items?filters
  ← useOLXiqueItems.js (hook)
  → OLXiquePage.jsx, HomePage.jsx

GET /api/v1/items/{id}
  ← ProductDetailPage.jsx
  → Renderizar detalhes

POST /api/v1/items
  ← CreateAdPage.jsx (form + imagens)
  → Criar anúncio

POST /api/v1/items/{id}/favorites
  ← ProductCard.jsx, ProductDetailPage.jsx
  → Adicionar aos favoritos

DELETE /api/v1/items/{id}/favorites
  ← ProductCard.jsx, FavoritesPage.jsx
  → Remover dos favoritos

GET /api/v1/items/favorites
  ← FavoritesPage.jsx
  → Listar favoritos

GET /api/v1/items/user/my-items?status=...
  ← MyAdsPage.jsx
  → Meus anúncios

PATCH /api/v1/items/{id}/pause?is_active=...
  ← MyAdsPage.jsx (toggle ativo/pausado)
  → Atualizar status
```

#### WeFood
```
GET /api/v1/wefood/restaurants?filters
  ← WeFoodPage.jsx
  → Listar restaurantes

GET /api/v1/wefood/restaurants/{id}
  ← RestaurantDetailPage.jsx
  → Detalhe restaurante

GET /api/v1/wefood/restaurants/{id}/menu
  ← RestaurantDetailPage.jsx
  → Menu do restaurante

GET /api/v1/wefood/categories
  ← WeFoodPage.jsx (filtro)
  → Categorias de comida

POST /api/v1/wefood/orders
  ← CartPage.jsx (checkout)
  → Criar pedido
```

#### Usuários
```
GET /api/v1/users/me
  ← ProfilePage.jsx, ProtectedRoute.jsx
  → Meu perfil

PUT /api/v1/users/me
  ← ProfilePage.jsx (form)
  → Atualizar perfil

POST /api/v1/users/me/foto-perfil
  ← ProfilePage.jsx (upload)
  → Atualizar foto

GET /api/v1/users/{id}
  ← ProductDetailPage.jsx (perfil vendedor)
  → Perfil público do usuário
```

---

## 🔒 Segurança

### Implementações

| Camada | Implementação |
|--------|---------------|
| **Auth** | JWT Bearer Token (30 min expiry) |
| **Password** | bcrypt (12 rounds) |
| **CORS** | Whitelist de origins |
| **Rate Limit** | 5/min login, 3/min register |
| **SQL Injection** | SQLAlchemy ORM (prepared statements) |
| **CSRF** | SameSite cookies (implícito em stateless JWT) |
| **Errors** | Mensagens genéricas em produção |
| **Logging** | JSON estruturado, sem PII |

### Headers de Segurança
```
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
CORS_CREDENTIALS=true
CORS_METHODS=GET,POST,PUT,PATCH,DELETE,OPTIONS
CORS_HEADERS=Authorization,Content-Type,Accept,Origin
```

### Rate Limiting
```
/api/v1/auth/login → 5 requisições / minuto (por IP)
/api/v1/auth/register → 3 requisições / minuto (por IP)
```

---

## ⚡ Performance e Caching

### Frontend Caching

```javascript
// apiClient + Retry automático
// Backoff exponencial: 1s → 2s → 4s
// Retenta em erros 5xx e timeouts

// useOLXiqueItems hook com filtros
// Re-fetch apenas quando filtros mudam
const { items, refresh } = useOLXiqueItems(filters);
// Não refetch quando component re-renders
```

### Backend Optimization

| Optimization | Implementação |
|--------------|---------------|
| **Indexes** | Column indexes em: email, category, user_id |
| **Pagination** | Limita 20 items/página por default |
| **Async** | AsyncPG + AsyncIO para I/O não-bloqueante |
| **Response Size** | Apenas campos necessários retornados |
| **Caching Headers** | Cache-Control em responses |

### Queries Otimizadas
```sql
-- Buscar items com filtros
SELECT items.* 
FROM items
WHERE is_active = true
  AND category = 'eletronicos'
  AND (title ILIKE '%iphone%' OR description ILIKE '%iphone%')
ORDER BY created_at DESC
LIMIT 20 OFFSET 0;

-- Calcula is_favorited para user
SELECT items.*, 
       CASE WHEN favorites.id IS NOT NULL THEN true ELSE false END as is_favorited
FROM items
LEFT JOIN favorites ON favorites.item_id = items.id 
  AND favorites.user_id = ?
WHERE items.is_active = true;
```

---

## 🚀 Logs e Monitoring

### Log Levels
```
INFO   → Requisições HTTP, loggins, eventos importantes
WARNING → Falhas de retry, rate limits
ERROR   → Erros de aplicação, falhas de banco
DEBUG   → (apenas em dev) Stack traces, query logs
```

### Exemplo de Log JSON
```json
{
  "timestamp": "2026-02-15T10:30:45.123Z",
  "level": "INFO",
  "event": "user_login",
  "user_id": "uuid",
  "ip": "192.168.1.100",
  "duration_ms": 145
}
```

---

**Documento finalizado em**: 17 de Fevereiro de 2026  
**Versão**: 1.0  
**Próxima revisão**: Quando nova feature for adicionada
