# API Endpoints Completos - Condessa da Penha

## 📋 Visão Geral

Documentação completa de **todos os endpoints** necessários para o funcionamento do ecossistema Condessa da Penha.

**Base URL:** `http://localhost:3003`

---

## 🔐 1. Autenticação

### POST `/auth/login`
Autenticação de usuário

**Request:**
```json
{
  "username": "usuario@email.com",
  "password": "senha123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGc...",
  "token_type": "bearer",
  "user": {
    "id": "uuid",
    "email": "usuario@email.com",
    "nome_completo": "João Silva",
    "bloco": "A",
    "apartamento": "101",
    "tipo_usuario": "morador"
  }
}
```

### POST `/auth/register`
Registro de novo usuário

**Request:**
```json
{
  "email": "usuario@email.com",
  "password": "senha123",
  "nome_completo": "João Silva",
  "bloco": "A",
  "apartamento": "101",
  "telefone": "11999999999"
}
```

### GET `/auth/me`
Dados do usuário autenticado

**Headers:** `Authorization: Bearer <token>`

---

## 🍔 2. WeFood (Delivery)

### Restaurantes

#### GET `/wefood/restaurants`
Lista todos os restaurantes

**Query Params:**
- `category` (opcional): filtrar por categoria
- `is_open` (opcional): true/false
- `limit` (opcional): default 20
- `offset` (opcional): default 0

**Response:**
```json
[
  {
    "id": 1,
    "name": "Burger King Express",
    "image": "/uploads/restaurants/burger.jpg",
    "rating": 4.8,
    "delivery_time": "30-40 min",
    "delivery_fee": 5.00,
    "categories": ["Hambúrguer", "Fast Food"],
    "is_open": true
  }
]
```

#### GET `/wefood/restaurants/:id`
Detalhes de um restaurante específico

**Response:**
```json
{
  "id": 1,
  "name": "Burger King Express",
  "banner": "/uploads/restaurants/burger_banner.jpg",
  "rating": 4.8,
  "total_reviews": 250,
  "delivery_time": "30-40 min",
  "delivery_fee": 5.00,
  "min_order": 15.00,
  "categories": ["Hambúrguer", "Fast Food"],
  "is_open": true,
  "opening_hours": "10:00-22:00"
}
```

#### GET `/wefood/restaurants/:id/menu`
Cardápio do restaurante

**Response:**
```json
{
  "sections": [
    {
      "name": "Entradas",
      "items": [
        {
          "id": 1,
          "name": "Batata Frita",
          "description": "Porção de batata frita crocante",
          "price": 12.00,
          "image": "/uploads/menu/batata.jpg"
        }
      ]
    },
    {
      "name": "Hambúrgueres",
      "items": [...]
    }
  ]
}
```

#### GET `/wefood/categories`
Lista de categorias de restaurantes

**Response:**
```json
[
  {
    "id": 1,
    "name": "Hambúrguer",
    "icon": "🍔",
    "slug": "hamburguer"
  },
  {
    "id": 2,
    "name": "Pizza",
    "icon": "🍕",
    "slug": "pizza"
  }
]
```

### Pedidos

#### POST `/wefood/orders`
Criar novo pedido

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "restaurant_id": 1,
  "items": [
    {
      "menu_item_id": 5,
      "quantity": 2,
      "notes": "Sem cebola"
    },
    {
      "menu_item_id": 8,
      "quantity": 1
    }
  ],
  "delivery_address": {
    "bloco": "A",
    "apartamento": "101",
    "complemento": "Próximo ao elevador"
  },
  "payment_method": "PIX"
}
```

**Response:**
```json
{
  "id": "order-uuid",
  "status": "confirmado",
  "total": 45.00,
  "delivery_fee": 5.00,
  "estimated_time": "30-40 min",
  "created_at": "2024-10-24T14:30:00Z"
}
```

#### GET `/wefood/orders/:id`
Detalhes do pedido

**Response:**
```json
{
  "id": "order-uuid",
  "restaurant": {
    "name": "Burger King Express",
    "phone": "11999999999"
  },
  "status": "em_preparo",
  "items": [...],
  "total": 45.00,
  "delivery_fee": 5.00,
  "timeline": [
    {
      "status": "confirmado",
      "timestamp": "2024-10-24T14:30:00Z"
    },
    {
      "status": "em_preparo",
      "timestamp": "2024-10-24T14:35:00Z"
    }
  ]
}
```

#### GET `/wefood/orders`
Lista pedidos do usuário

**Headers:** `Authorization: Bearer <token>`

**Query Params:**
- `status` (opcional): filtrar por status
- `limit` (opcional)

---

## 🐦 3. Xuittwer (Rede Social)

### Posts

#### GET `/xuittwer/feed`
Feed de posts

**Headers:** `Authorization: Bearer <token>`

**Query Params:**
- `limit` (opcional): default 20
- `offset` (opcional): default 0

**Response:**
```json
[
  {
    "id": "post-uuid",
    "author": {
      "id": "user-uuid",
      "username": "joao_101",
      "nome_completo": "João Silva",
      "avatar": "/uploads/avatars/joao.jpg",
      "bloco": "A",
      "apartamento": "101"
    },
    "content": "A piscina está incrível hoje! 🏊‍♂️",
    "image": "/uploads/posts/piscina.jpg",
    "likes_count": 12,
    "comments_count": 3,
    "shares_count": 2,
    "is_liked": false,
    "created_at": "2024-10-24T14:30:00Z"
  }
]
```

#### POST `/xuittwer/posts`
Criar novo post

**Headers:** `Authorization: Bearer <token>`

**Request (multipart/form-data):**
```
content: "A piscina está incrível hoje! 🏊‍♂️"
image: <file> (opcional)
```

**Response:**
```json
{
  "id": "post-uuid",
  "content": "...",
  "created_at": "2024-10-24T14:30:00Z"
}
```

#### POST `/xuittwer/posts/:id/like`
Curtir um post

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "liked": true,
  "likes_count": 13
}
```

#### POST `/xuittwer/posts/:id/comment`
Comentar em um post

**Request:**
```json
{
  "content": "Concordo! Está ótimo mesmo!"
}
```

#### GET `/xuittwer/posts/:id/comments`
Listar comentários de um post

**Response:**
```json
[
  {
    "id": "comment-uuid",
    "author": {
      "username": "maria_202",
      "nome_completo": "Maria Santos",
      "avatar": "/uploads/avatars/maria.jpg"
    },
    "content": "Concordo! Está ótimo mesmo!",
    "created_at": "2024-10-24T14:35:00Z"
  }
]
```

#### DELETE `/xuittwer/posts/:id`
Deletar post (apenas autor ou admin)

### Perfil

#### GET `/xuittwer/users/:username`
Perfil de um usuário

**Response:**
```json
{
  "id": "user-uuid",
  "username": "joao_101",
  "nome_completo": "João Silva",
  "avatar": "/uploads/avatars/joao.jpg",
  "banner": "/uploads/banners/joao.jpg",
  "bio": "Morador do Bloco A desde 2020",
  "bloco": "A",
  "apartamento": "101",
  "posts_count": 120,
  "followers_count": 45,
  "following_count": 67,
  "is_following": false,
  "member_since": "2020-01-15"
}
```

#### GET `/xuittwer/users/:username/posts`
Posts de um usuário

#### POST `/xuittwer/users/:username/follow`
Seguir/deixar de seguir usuário

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "is_following": true
}
```

### Notificações

#### GET `/xuittwer/notifications`
Listar notificações

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
[
  {
    "id": "notif-uuid",
    "type": "like",
    "actor": {
      "username": "maria_202",
      "nome_completo": "Maria Santos",
      "avatar": "/uploads/avatars/maria.jpg"
    },
    "post": {
      "id": "post-uuid",
      "preview": "A piscina está incrível..."
    },
    "is_read": false,
    "created_at": "2024-10-24T14:30:00Z"
  }
]
```

#### PUT `/xuittwer/notifications/:id/read`
Marcar notificação como lida

### Trending

#### GET `/xuittwer/trending`
Hashtags em alta

**Response:**
```json
[
  {
    "hashtag": "ChurrascoBloco3",
    "posts_count": 15
  },
  {
    "hashtag": "ManutencaoElevador",
    "posts_count": 8
  }
]
```

---

## 📢 4. ReclameAli (Reclamações)

### Reclamações

#### GET `/reclameali/complaints`
Listar reclamações

**Query Params:**
- `status` (opcional): aberta, em_analise, resolvida, arquivada
- `category` (opcional)
- `urgency` (opcional): normal, media, urgente
- `limit` (opcional)
- `offset` (opcional)

**Response:**
```json
[
  {
    "id": "complaint-uuid",
    "title": "Vazamento no 3º andar",
    "category": "manutencao",
    "status": "em_analise",
    "urgency": "urgente",
    "author": {
      "nome_completo": "João Silva",
      "bloco": "B",
      "apartamento": "301"
    },
    "description_preview": "Há um vazamento constante no teto...",
    "views_count": 45,
    "created_at": "2024-10-20T14:30:00Z"
  }
]
```

#### POST `/reclameali/complaints`
Criar nova reclamação

**Headers:** `Authorization: Bearer <token>`

**Request (multipart/form-data):**
```
title: "Vazamento no 3º andar"
category: "manutencao"
urgency: "urgente"
description: "Há um vazamento constante no teto do corredor..."
photos: <file[]> (até 5 fotos)
```

**Response:**
```json
{
  "id": "complaint-uuid",
  "title": "Vazamento no 3º andar",
  "status": "aberta",
  "created_at": "2024-10-20T14:30:00Z"
}
```

#### GET `/reclameali/complaints/:id`
Detalhes da reclamação

**Response:**
```json
{
  "id": "complaint-uuid",
  "title": "Vazamento no 3º andar",
  "category": "manutencao",
  "status": "em_analise",
  "urgency": "urgente",
  "description": "Há um vazamento constante no teto do corredor...",
  "photos": [
    "/uploads/complaints/photo1.jpg",
    "/uploads/complaints/photo2.jpg"
  ],
  "author": {
    "id": "user-uuid",
    "nome_completo": "João Silva",
    "bloco": "B",
    "apartamento": "301"
  },
  "views_count": 45,
  "created_at": "2024-10-20T14:30:00Z",
  "timeline": [
    {
      "status": "aberta",
      "message": "Reclamação criada",
      "timestamp": "2024-10-20T14:30:00Z"
    },
    {
      "status": "em_analise",
      "message": "Em análise pela administração",
      "timestamp": "2024-10-20T15:00:00Z"
    }
  ],
  "comments": [...]
}
```

#### POST `/reclameali/complaints/:id/comments`
Adicionar comentário/atualização

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "content": "Já entramos em contato com o encanador..."
}
```

#### PUT `/reclameali/complaints/:id/status`
Atualizar status (apenas síndico/admin)

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "status": "resolvida",
  "message": "Problema resolvido"
}
```

#### POST `/reclameali/complaints/:id/evaluate`
Avaliar resolução

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "rating": "satisfeito",
  "comment": "Problema resolvido rapidamente!"
}
```

#### GET `/reclameali/categories`
Listar categorias

**Response:**
```json
[
  {
    "id": 1,
    "name": "Manutenção",
    "slug": "manutencao",
    "icon": "🔧"
  },
  {
    "id": 2,
    "name": "Limpeza",
    "slug": "limpeza",
    "icon": "🧹"
  }
]
```

---

## 🛒 5. OLXique (Marketplace)

### Itens

#### GET `/olxique/items`
Listar produtos

**Query Params:**
- `category` (opcional)
- `condition` (opcional): novo, seminovo, usado
- `min_price` (opcional)
- `max_price` (opcional)
- `search` (opcional)
- `sort` (opcional): recentes, preco_asc, preco_desc
- `limit` (opcional)
- `offset` (opcional)

**Response:**
```json
[
  {
    "id": 1,
    "title": "iPhone 12",
    "description": "iPhone 12 em excelente estado",
    "price": 2500.00,
    "category": "eletronicos",
    "condition": "seminovo",
    "images": [
      "/uploads/items/iphone1.jpg",
      "/uploads/items/iphone2.jpg"
    ],
    "main_image": "/uploads/items/iphone1.jpg",
    "owner": {
      "nome_completo": "João Silva",
      "bloco": "A",
      "apartamento": "101"
    },
    "views_count": 45,
    "is_favorited": false,
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

#### POST `/olxique/items`
Criar novo anúncio

**Headers:** `Authorization: Bearer <token>`

**Request (multipart/form-data):**
```
title: "iPhone 12"
description: "iPhone 12 em excelente estado"
price: 2500.00
category: "eletronicos"
condition: "seminovo"
images: <file[]> (1 a 8 fotos)
contact_whatsapp: "11999999999"
contact_internal: true
```

**Response:**
```json
{
  "id": 1,
  "title": "iPhone 12",
  "created_at": "2024-01-15T10:30:00Z"
}
```

#### GET `/olxique/items/:id`
Detalhes do produto

**Response:**
```json
{
  "id": 1,
  "title": "iPhone 12 64GB Preto",
  "description": "iPhone 12 em excelente estado. Bateria 95%. Sem riscos. Acompanha caixa e carregador.",
  "price": 2500.00,
  "category": "eletronicos",
  "condition": "seminovo",
  "images": [
    "/uploads/items/iphone1.jpg",
    "/uploads/items/iphone2.jpg",
    "/uploads/items/iphone3.jpg"
  ],
  "owner": {
    "id": "user-uuid",
    "nome_completo": "João Silva",
    "bloco": "A",
    "apartamento": "101",
    "avatar": "/uploads/avatars/joao.jpg",
    "rating": 4.8,
    "total_reviews": 15,
    "member_since": "2022-01-15"
  },
  "contact": {
    "whatsapp": "11999999999",
    "internal_chat": true
  },
  "views_count": 45,
  "is_favorited": false,
  "is_owner": false,
  "created_at": "2024-01-15T10:30:00Z"
}
```

#### PUT `/olxique/items/:id`
Atualizar anúncio (apenas dono)

**Headers:** `Authorization: Bearer <token>`

#### DELETE `/olxique/items/:id`
Deletar anúncio (apenas dono ou admin)

**Headers:** `Authorization: Bearer <token>`

#### PUT `/olxique/items/:id/pause`
Pausar/ativar anúncio

**Headers:** `Authorization: Bearer <token>`

**Request:**
```json
{
  "is_active": false
}
```

#### POST `/olxique/items/:id/favorite`
Favoritar/desfavoritar produto

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "is_favorited": true
}
```

#### GET `/olxique/my-items`
Meus anúncios

**Headers:** `Authorization: Bearer <token>`

**Query Params:**
- `status` (opcional): active, paused, sold

#### GET `/olxique/favorites`
Meus favoritos

**Headers:** `Authorization: Bearer <token>`

#### GET `/olxique/categories`
Listar categorias

**Response:**
```json
[
  {
    "id": 1,
    "name": "Eletrônicos",
    "slug": "eletronicos",
    "icon": "📱"
  }
]
```

---

## 📰 6. Informe (Comunicados)

### Posts

#### GET `/informe/posts`
Listar comunicados

**Query Params:**
- `category` (opcional)
- `priority` (opcional): normal, importante, urgente
- `search` (opcional)
- `limit` (opcional)
- `offset` (opcional)

**Response:**
```json
[
  {
    "id": "post-uuid",
    "title": "Assembleia Extraordinária - 30/10/2024",
    "category": "assembleia",
    "priority": "importante",
    "content_preview": "Convocamos todos os moradores para...",
    "author": {
      "nome_completo": "Síndico João Silva",
      "tipo_usuario": "sindico"
    },
    "views_count": 156,
    "is_featured": true,
    "created_at": "2024-10-24T10:30:00Z"
  }
]
```

#### GET `/informe/posts/:id`
Detalhes do comunicado

**Response:**
```json
{
  "id": "post-uuid",
  "title": "Limpeza de Caixa D'água - Bloco C",
  "category": "manutencao",
  "priority": "importante",
  "content": "Informamos que no dia 30/10/2024 será realizada a limpeza da caixa d'água do Bloco C...",
  "author": {
    "id": "user-uuid",
    "nome_completo": "Síndico João Silva",
    "tipo_usuario": "sindico",
    "avatar": "/uploads/avatars/sindico.jpg"
  },
  "attachments": [
    {
      "id": 1,
      "filename": "cronograma_manutencao.pdf",
      "size": 245000,
      "url": "/uploads/informe/cronograma.pdf"
    }
  ],
  "views_count": 156,
  "is_featured": false,
  "is_pinned": false,
  "created_at": "2024-10-28T10:30:00Z"
}
```

#### POST `/informe/posts`
Criar comunicado (apenas síndico/admin)

**Headers:** `Authorization: Bearer <token>`

**Request (multipart/form-data):**
```
title: "Limpeza de Caixa D'água"
category: "manutencao"
priority: "importante"
content: "Informamos que no dia 30/10/2024..."
attachments: <file[]> (PDFs, imagens)
is_featured: true
is_pinned: false
send_email_notification: true
```

#### PUT `/informe/posts/:id`
Atualizar comunicado (apenas autor ou admin)

#### DELETE `/informe/posts/:id`
Deletar comunicado (apenas autor ou admin)

#### GET `/informe/featured`
Comunicado em destaque

**Response:**
```json
{
  "id": "post-uuid",
  "title": "Assembleia Extraordinária - 30/10/2024",
  "content_preview": "Convocamos todos os moradores...",
  "created_at": "2024-10-24T10:30:00Z"
}
```

#### GET `/informe/categories`
Listar categorias

**Response:**
```json
[
  {
    "id": 1,
    "name": "Avisos Gerais",
    "slug": "avisos",
    "icon": "📢"
  },
  {
    "id": 2,
    "name": "Assembleias",
    "slug": "assembleias",
    "icon": "📋"
  }
]
```

---

## 📊 7. Estatísticas e Relatórios (Admin/Síndico)

#### GET `/admin/stats/overview`
Visão geral do sistema

**Headers:** `Authorization: Bearer <token>` (requer admin/síndico)

**Response:**
```json
{
  "total_users": 500,
  "total_active_ads": 120,
  "total_complaints": 45,
  "complaints_resolved": 38,
  "total_posts": 1250,
  "total_orders": 340
}
```

#### GET `/admin/stats/complaints`
Estatísticas de reclamações

#### GET `/admin/stats/marketplace`
Estatísticas do marketplace

---

## 🔔 8. Notificações Globais

#### GET `/notifications`
Notificações gerais do usuário

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
[
  {
    "id": "notif-uuid",
    "type": "wefood_order_status",
    "title": "Seu pedido saiu para entrega",
    "message": "O pedido #123 está a caminho",
    "link": "/wefood/orders/123",
    "is_read": false,
    "created_at": "2024-10-24T15:30:00Z"
  },
  {
    "id": "notif-uuid-2",
    "type": "reclameali_update",
    "title": "Atualização na sua reclamação",
    "message": "A reclamação #456 foi atualizada",
    "link": "/reclameali/complaint/456",
    "is_read": false,
    "created_at": "2024-10-24T14:20:00Z"
  }
]
```

#### PUT `/notifications/:id/read`
Marcar como lida

#### PUT `/notifications/read-all`
Marcar todas como lidas

---

## 🔍 9. Busca Global

#### GET `/search`
Busca global no sistema

**Query Params:**
- `q` (obrigatório): termo de busca
- `scope` (opcional): wefood, xuittwer, reclameali, olxique, informe, all

**Response:**
```json
{
  "results": {
    "olxique": [
      {
        "type": "item",
        "id": 1,
        "title": "iPhone 12",
        "link": "/olxique/produto/1"
      }
    ],
    "xuittwer": [
      {
        "type": "post",
        "id": "post-uuid",
        "content": "A piscina está incrível...",
        "link": "/xuittwer/post/post-uuid"
      }
    ],
    "informe": [...]
  },
  "total_results": 15
}
```

---

## 📤 10. Upload de Arquivos

#### POST `/upload/image`
Upload de imagem

**Headers:** `Authorization: Bearer <token>`

**Request (multipart/form-data):**
```
image: <file>
context: "profile" | "post" | "item" | "complaint"
```

**Response:**
```json
{
  "url": "/uploads/images/abc123.jpg",
  "filename": "abc123.jpg",
  "size": 245000
}
```

#### POST `/upload/document`
Upload de documento (PDF)

---

## 🎨 11. Configurações do Usuário

#### GET `/users/me/settings`
Configurações do usuário

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "notifications": {
    "email": true,
    "push": true,
    "xuittwer_likes": true,
    "xuittwer_comments": true,
    "wefood_updates": true,
    "reclameali_updates": true,
    "informe_new_posts": true
  },
  "privacy": {
    "show_apartment": true,
    "allow_messages": true
  }
}
```

#### PUT `/users/me/settings`
Atualizar configurações

#### PUT `/users/me/profile`
Atualizar perfil

**Request:**
```json
{
  "nome_completo": "João Silva",
  "telefone": "11999999999",
  "bio": "Morador do Bloco A",
  "avatar": "/uploads/avatars/new.jpg"
}
```

---

## 📋 Modelos de Dados (Database)

### Tabelas Necessárias

#### 1. `moradores` (users) - ✅ Existe
```sql
id (UUID)
email (String, unique)
hashed_password (String)
nome_completo (String)
bloco (String)
apartamento (String)
telefone (String)
tipo_usuario (String: morador, sindico, admin)
avatar (String)
bio (Text)
is_active (Boolean)
is_admin (Boolean)
data_criacao (DateTime)
```

#### 2. `wefood_restaurants` - ❌ Criar
```sql
id (Integer)
name (String)
banner (String)
image (String)
rating (Float)
total_reviews (Integer)
delivery_time (String)
delivery_fee (Float)
min_order (Float)
is_open (Boolean)
opening_hours (String)
created_at (DateTime)
```

#### 3. `wefood_menu_items` - ❌ Criar
```sql
id (Integer)
restaurant_id (FK)
section (String)
name (String)
description (Text)
price (Float)
image (String)
is_available (Boolean)
```

#### 4. `wefood_orders` - ❌ Criar
```sql
id (UUID)
user_id (FK)
restaurant_id (FK)
status (Enum: confirmado, em_preparo, saiu_entrega, entregue)
total (Float)
delivery_fee (Float)
delivery_address (JSON)
payment_method (String)
estimated_time (String)
created_at (DateTime)
```

#### 5. `wefood_order_items` - ❌ Criar
```sql
id (Integer)
order_id (FK)
menu_item_id (FK)
quantity (Integer)
notes (Text)
price (Float)
```

#### 6. `xuittwer_posts` - ❌ Criar
```sql
id (UUID)
author_id (FK)
content (Text, max 280)
image (String, optional)
likes_count (Integer)
comments_count (Integer)
shares_count (Integer)
created_at (DateTime)
```

#### 7. `xuittwer_likes` - ❌ Criar
```sql
id (Integer)
post_id (FK)
user_id (FK)
created_at (DateTime)
UNIQUE(post_id, user_id)
```

#### 8. `xuittwer_comments` - ❌ Criar
```sql
id (UUID)
post_id (FK)
author_id (FK)
content (Text)
created_at (DateTime)
```

#### 9. `xuittwer_follows` - ❌ Criar
```sql
id (Integer)
follower_id (FK)
following_id (FK)
created_at (DateTime)
UNIQUE(follower_id, following_id)
```

#### 10. `reclameali_complaints` - ❌ Criar
```sql
id (UUID)
title (String)
category (String)
status (Enum: aberta, em_analise, resolvida, arquivada)
urgency (Enum: normal, media, urgente)
description (Text)
photos (Array/JSON)
author_id (FK)
views_count (Integer)
rating (String, optional)
created_at (DateTime)
```

#### 11. `reclameali_comments` - ❌ Criar
```sql
id (UUID)
complaint_id (FK)
author_id (FK)
content (Text)
is_official (Boolean)
created_at (DateTime)
```

#### 12. `items` - ✅ Existe (OLXique)
```sql
-- Adicionar campos:
views_count (Integer)
is_active (Boolean)
contact_whatsapp (String)
contact_internal (Boolean)
```

#### 13. `olxique_favorites` - ❌ Criar
```sql
id (Integer)
item_id (FK)
user_id (FK)
created_at (DateTime)
UNIQUE(item_id, user_id)
```

#### 14. `informe_posts` - ❌ Criar
```sql
id (UUID)
title (String)
category (String)
priority (Enum: normal, importante, urgente)
content (Text)
author_id (FK)
views_count (Integer)
is_featured (Boolean)
is_pinned (Boolean)
created_at (DateTime)
```

#### 15. `informe_attachments` - ❌ Criar
```sql
id (Integer)
post_id (FK)
filename (String)
size (Integer)
url (String)
created_at (DateTime)
```

#### 16. `notifications` - ❌ Criar
```sql
id (UUID)
user_id (FK)
type (String)
title (String)
message (Text)
link (String)
is_read (Boolean)
created_at (DateTime)
```

---

## 🔐 Middleware de Autenticação

Todas as rotas protegidas devem validar:
1. Token JWT presente no header
2. Token válido e não expirado
3. Usuário existe e está ativo
4. Permissões apropriadas (admin/síndico quando necessário)

---

## 📦 Próximos Passos

### Fase 1: Backend WeFood
- [ ] Criar modelos de dados
- [ ] Implementar endpoints de restaurantes
- [ ] Implementar endpoints de pedidos
- [ ] Testar fluxo completo

### Fase 2: Backend Xuittwer
- [ ] Criar modelos de dados
- [ ] Implementar endpoints de posts
- [ ] Implementar sistema de likes/comentários
- [ ] Implementar sistema de follows

### Fase 3: Backend ReclameAli
- [ ] Criar modelos de dados
- [ ] Implementar CRUD de reclamações
- [ ] Implementar sistema de comentários
- [ ] Implementar sistema de avaliação

### Fase 4: Backend Informe
- [ ] Criar modelos de dados
- [ ] Implementar CRUD de comunicados
- [ ] Implementar upload de anexos
- [ ] Implementar sistema de destaque

### Fase 5: Integração
- [ ] Sistema de notificações global
- [ ] Busca global
- [ ] WebSockets para tempo real
- [ ] Testes de integração

---

**Status:** 📝 Especificação completa - Pronto para implementação
**Última atualização:** 24/10/2025

