# 📡 Documentação de Endpoints - Condessa da Penha

Guia completo de todos os endpoints da API com exemplos de requisição e resposta.

## 📋 Sumário

- [Endpoints Gerais](#endpoints-gerais)
- [Autenticação](#autenticação)
- [Usuários](#usuários)
- [OLXique (Marketplace)](#olxique-marketplace)
- [WeFood (Delivery)](#wefood-delivery)
- [Códigos de Status](#códigos-de-status)
- [Tratamento de Erros](#tratamento-de-erros)

---

## 🔧 Endpoints Gerais

### GET `/`

**Descrição:** Retorna informações sobre a API e status dos módulos.

**Autenticação:** Não requerida

**Resposta:**
```json
{
  "message": "🏠 Bem-vindo à API Condessa da Penha!",
  "version": "5.0.0",
  "modules": {
    "olxique": "✅ Active",
    "wefood": "✅ Active",
    "xuittwer": "🔄 Coming soon",
    "reclameali": "🔄 Coming soon",
    "informe": "🔄 Coming soon"
  }
}
```

---

### GET `/health`

**Descrição:** Health check da aplicação com status do banco de dados.

**Autenticação:** Não requerida

**Resposta (Sucesso - 200):**
```json
{
  "status": "healthy",
  "version": "5.0.0",
  "timestamp": "2026-02-18T00:47:59.458495+00:00",
  "dependencies": {
    "database": "ok"
  }
}
```

**Resposta (Degradado - 503):**
```json
{
  "status": "degraded",
  "version": "5.0.0",
  "timestamp": "2026-02-18T00:47:59.458495+00:00",
  "dependencies": {
    "database": "error",
    "database_error": "Connection timeout"
  }
}
```

---

## 🔐 Autenticação

Todos os endpoints autenticados requerem um header `Authorization: Bearer <token>`.

### POST `/auth/login`

**Descrição:** Autentica um usuário e retorna um JWT Bearer Token.

**Autenticação:** Não requerida

**Rate Limit:** 5 requisições por minuto

**Body (form-urlencoded):**
```
username=usuario@email.com
password=senha123
```

**Resposta (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_at": 1708154879000
}
```

**Erros Possíveis:**
- `401 Unauthorized` — Email ou senha incorretos
- `403 Forbidden` — Usuário está inativo
- `429 Too Many Requests` — Limite de requisições excedido

**Exemplo cURL:**
```bash
curl -X POST http://localhost:3033/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=usuario@email.com&password=senha123"
```

---

### POST `/auth/register`

**Descrição:** Registra um novo usuário no sistema.

**Autenticação:** Não requerida

**Rate Limit:** 3 requisições por minuto

**Body (JSON):**
```json
{
  "email": "novo@email.com",
  "password": "senha123",
  "nome_completo": "João Silva",
  "bloco": "3",
  "apartamento": "402",
  "telefone": "+5511999999999"
}
```

**Resposta (201):**
```json
{
  "message": "Usuário criado com sucesso!",
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "email": "novo@email.com",
  "nome_completo": "João Silva",
  "is_active": true,
  "is_admin": false
}
```

**Erros Possíveis:**
- `400 Bad Request` — Email já cadastrado
- `422 Unprocessable Entity` — Validação falhou
- `429 Too Many Requests` — Limite de requisições excedido

---

### GET `/auth/protected`

**Descrição:** Endpoint de teste que requer autenticação.

**Autenticação:** Requerida (Bearer Token)

**Resposta (200):**
```json
{
  "message": "Acesso autorizado",
  "user": {
    "email": "usuario@email.com",
    "tipo_usuario": "morador"
  }
}
```

**Erros Possíveis:**
- `401 Unauthorized` — Token ausente ou inválido

---

## 👥 Usuários

### GET `/users/me`

**Descrição:** Retorna dados do usuário autenticado.

**Autenticação:** Requerida

**Header:**
```
Authorization: Bearer <seu_token>
```

**Resposta (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "email": "usuario@email.com",
  "nome_completo": "João Silva",
  "bloco": "3",
  "apartamento": "402",
  "telefone": "+5511999999999",
  "tipo_usuario": "morador",
  "is_active": true,
  "is_admin": false,
  "foto_perfil_url": "https://api.example.com/uploads/...",
  "created_at": "2026-02-10T14:30:00Z",
  "updated_at": "2026-02-15T10:45:00Z"
}
```

---

### GET `/users/{user_id}`

**Descrição:** Obtém informações públicas de um usuário.

**Autenticação:** Não requerida

**Parâmetros:**
- `user_id` (path, required) — UUID do usuário

**Resposta (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "nome_completo": "João Silva",
  "bloco": "3",
  "apartamento": "402",
  "foto_perfil_url": "https://api.example.com/uploads/...",
  "is_active": true
}
```

---

### PUT `/users/me`

**Descrição:** Atualiza dados do perfil do usuário autenticado.

**Autenticação:** Requerida

**Body (JSON):**
```json
{
  "nome_completo": "João Pedro Silva",
  "bloco": "3",
  "apartamento": "402",
  "telefone": "+5511988888888"
}
```

**Resposta (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "email": "usuario@email.com",
  "nome_completo": "João Pedro Silva",
  "bloco": "3",
  "apartamento": "402",
  "telefone": "+5511988888888",
  "is_active": true,
  "is_admin": false,
  "updated_at": "2026-02-17T15:20:00Z"
}
```

---

### POST `/users/me/foto-perfil`

**Descrição:** Faz upload da foto de perfil do usuário.

**Autenticação:** Requerida

**Content-Type:** `multipart/form-data`

**Body:**
```
file: <arquivo_imagem>
```

**Resposta (200):**
```json
{
  "message": "Foto de perfil atualizada com sucesso",
  "foto_perfil_url": "https://api.example.com/uploads/550e8400.jpg"
}
```

**Erros Possíveis:**
- `400 Bad Request` — Arquivo inválido ou muito grande
- `415 Unsupported Media Type` — Tipo de arquivo não permitido

---

## 🛍️ OLXique (Marketplace)

### POST `/olxique/items/`

**Descrição:** Cria novo item (anúncio) no marketplace.

**Autenticação:** Requerida

**Content-Type:** `multipart/form-data`

**Body:**
```
title: "iPhone 13 Pro"
description: "Celular em perfeito estado, 256GB"
price: 2500.00
category: "celulares_telefonia"
condition: "seminovo"
contact_whatsapp: "+5511999999999"
contact_internal: true
images: <arquivo1>, <arquivo2>, ...
```

**Categorias Disponíveis:**
- `imoveis`, `autos`, `autopecas`, `celulares_telefonia`
- `casa_decoracao_utensilios`, `esportes_fitness`, `servicos`
- `moda_beleza`, `artigos_infantis`, `animais_estimacao`
- `musica_hobbies`, `agro_industria`, `vagas_emprego`
- `comercio`, `cameras_drones`, `games`, `tvs_video`
- `audio`, `informatica`, `eletro`, `moveis`
- `materiais_construcao`, `escritorio_home_office`, `outros`

**Condições Disponíveis:**
- `novo`, `seminovo`, `usado`, `recondicionado`, `avariado`

**Resposta (201):**
```json
{
  "id": 1,
  "title": "iPhone 13 Pro",
  "description": "Celular em perfeito estado, 256GB",
  "price": 2500.00,
  "category": "celulares_telefonia",
  "condition": "seminovo",
  "image_path": "https://api.example.com/uploads/...",
  "images": [
    {
      "id": 1,
      "image_path": "https://api.example.com/uploads/image1.jpg",
      "order": 0
    }
  ],
  "views_count": 0,
  "is_active": true,
  "contact_whatsapp": "+5511999999999",
  "contact_internal": true,
  "owner_id": "550e8400-e29b-41d4-a716-446655440000",
  "owner": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nome_completo": "João Silva",
    "bloco": "3",
    "apartamento": "402"
  },
  "created_at": "2026-02-17T15:20:00Z",
  "is_favorited": false,
  "is_owner": true
}
```

---

### GET `/olxique/items/`

**Descrição:** Lista todos os itens com filtros opcionais.

**Autenticação:** Não requerida

**Query Parameters:**
- `category` (optional) — Filtrar por categoria
- `condition` (optional) — Filtrar por condição
- `min_price` (optional) — Preço mínimo
- `max_price` (optional) — Preço máximo
- `search` (optional) — Buscar por título/descrição
- `sort` (optional) — `recentes`, `preco_asc`, `preco_desc` (default: `recentes`)
- `page` (optional) — Número da página (default: 1)
- `page_size` (optional) — Itens por página (default: 20)

**Resposta (200):**
```json
[
  {
    "id": 1,
    "title": "iPhone 13 Pro",
    "price": 2500.00,
    "category": "celulares_telefonia",
    "condition": "seminovo",
    "image_path": "https://api.example.com/uploads/...",
    "views_count": 45,
    "is_active": true,
    "owner_id": "550e8400-e29b-41d4-a716-446655440000",
    "owner": {
      "nome_completo": "João Silva"
    },
    "created_at": "2026-02-17T15:20:00Z",
    "is_favorited": false,
    "is_owner": false
  }
]
```

---

### GET `/olxique/items/{item_id}`

**Descrição:** Obtém detalhes de um item específico.

**Autenticação:** Não requerida

**Parâmetros:**
- `item_id` (path, required) — ID do item

**Resposta (200):**
```json
{
  "id": 1,
  "title": "iPhone 13 Pro",
  "description": "Celular em perfeito estado, 256GB, com caixa",
  "price": 2500.00,
  "category": "celulares_telefonia",
  "condition": "seminovo",
  "image_path": "https://api.example.com/uploads/...",
  "images": [
    {
      "id": 1,
      "image_path": "https://api.example.com/uploads/image1.jpg",
      "order": 0
    },
    {
      "id": 2,
      "image_path": "https://api.example.com/uploads/image2.jpg",
      "order": 1
    }
  ],
  "views_count": 127,
  "is_active": true,
  "contact_whatsapp": "+5511999999999",
  "contact_internal": true,
  "owner_id": "550e8400-e29b-41d4-a716-446655440000",
  "owner": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nome_completo": "João Silva",
    "bloco": "3",
    "apartamento": "402"
  },
  "created_at": "2026-02-17T15:20:00Z",
  "is_favorited": true,
  "is_owner": false
}
```

---

### PATCH `/olxique/items/{item_id}`

**Descrição:** Atualiza informações de um item (apenas proprietário).

**Autenticação:** Requerida

**Parâmetros:**
- `item_id` (path, required) — ID do item

**Body (JSON):**
```json
{
  "title": "iPhone 13 Pro - Promo",
  "price": 2200.00,
  "description": "Preço reduzido!"
}
```

**Resposta (200):** Retorna item atualizado (mesmo formato do GET)

**Erros Possíveis:**
- `401 Unauthorized` — Não autenticado
- `403 Forbidden` — Você não é o proprietário

---

### PUT `/olxique/items/{item_id}/pause`

**Descrição:** Pausa/desativa um item (apenas proprietário).

**Autenticação:** Requerida

**Resposta (200):**
```json
{
  "id": 1,
  "title": "iPhone 13 Pro",
  ...
  "is_active": false
}
```

---

### POST `/olxique/items/{item_id}/favorite`

**Descrição:** Marca/desmarcar item como favorito.

**Autenticação:** Requerida

**Body:** (corpo vazio)

**Resposta (200):**
```json
{
  "is_favorited": true
}
```

---

### GET `/olxique/items/my/items`

**Descrição:** Lista seus próprios itens anúnciados.

**Autenticação:** Requerida

**Query Parameters:**
- `page` (optional) — Página (default: 1)
- `page_size` (optional) — Itens por página (default: 20)

**Resposta (200):** Array de items (mesmo formato de GET /items/)

---

### GET `/olxique/items/my/favorites`

**Descrição:** Lista seus itens favoritos.

**Autenticação:** Requerida

**Resposta (200):** Array de items favoritos

---

### DELETE `/olxique/items/{item_id}`

**Descrição:** Deleta um item permanentemente (apenas proprietário).

**Autenticação:** Requerida

**Resposta (204):** No content (sucesso)

**Erros Possíveis:**
- `403 Forbidden` — Você não é o proprietário
- `404 Not Found` — Item não existe

---

## 🍕 WeFood (Delivery)

### GET `/wefood/restaurants/`

**Descrição:** Lista todos os restaurantes disponíveis.

**Autenticação:** Não requerida

**Query Parameters:**
- `skip` (optional) — Registros a pular (default: 0)
- `limit` (optional) — Limite de registros (default: 50)

**Resposta (200):**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Pizzaria da Esquina",
    "description": "A melhor pizza do bairro",
    "logo_url": "https://api.example.com/uploads/logo.jpg",
    "phone": "+5511999999999",
    "average_rating": 4.8,
    "delivery_fee": 5.00,
    "is_active": true,
    "created_at": "2026-01-10T14:30:00Z"
  }
]
```

---

### GET `/wefood/restaurants/{restaurant_id}`

**Descrição:** Obtém detalhes de um restaurante.

**Autenticação:** Não requerida

**Parâmetros:**
- `restaurant_id` (path, required) — UUID do restaurante

**Resposta (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Pizzaria da Esquina",
  "description": "A melhor pizza do bairro",
  "logo_url": "https://api.example.com/uploads/logo.jpg",
  "phone": "+5511999999999",
  "address": "Rua das Flores, 123",
  "average_rating": 4.8,
  "delivery_fee": 5.00,
  "delivery_time_min": 30,
  "delivery_time_max": 45,
  "is_active": true,
  "categories": ["pizza", "bebidas"],
  "created_at": "2026-01-10T14:30:00Z"
}
```

---

### GET `/wefood/restaurants/{restaurant_id}/menu`

**Descrição:** Obtém o menu de um restaurante.

**Autenticação:** Não requerida

**Resposta (200):**
```json
{
  "restaurant_id": "550e8400-e29b-41d4-a716-446655440000",
  "restaurant_name": "Pizzaria da Esquina",
  "categories": [
    {
      "id": 1,
      "name": "Pizzas",
      "items": [
        {
          "id": 1,
          "name": "Pizza Margherita",
          "description": "Molho, mozzarella e manjericão",
          "price": 45.00,
          "available": true
        }
      ]
    }
  ]
}
```

---

### GET `/wefood/restaurants/categories/all`

**Descrição:** Lista todas as categorias de restaurantes.

**Autenticação:** Não requerida

**Resposta (200):**
```json
[
  {
    "id": 1,
    "name": "Pizzarias",
    "icon_url": "https://api.example.com/icons/pizza.png"
  },
  {
    "id": 2,
    "name": "Hambúrgueres",
    "icon_url": "https://api.example.com/icons/burger.png"
  }
]
```

---

### POST `/wefood/orders/`

**Descrição:** Cria um novo pedido.

**Autenticação:** Requerida

**Body (JSON):**
```json
{
  "restaurant_id": "550e8400-e29b-41d4-a716-446655440000",
  "items": [
    {
      "item_id": 1,
      "quantity": 2,
      "special_instructions": "Sem cebola"
    }
  ],
  "delivery_address": "Rua das Flores, 123, Apt 402",
  "phone": "+5511999999999",
  "notes": "Entregar na portaria"
}
```

**Resposta (201):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "user_id": "550e8400-e29b-41d4-a716-446655440001",
  "restaurant_id": "550e8400-e29b-41d4-a716-446655440000",
  "restaurant_name": "Pizzaria da Esquina",
  "items": [
    {
      "item_id": 1,
      "item_name": "Pizza Margherita",
      "quantity": 2,
      "unit_price": 45.00,
      "subtotal": 90.00,
      "special_instructions": "Sem cebola"
    }
  ],
  "subtotal": 90.00,
  "delivery_fee": 5.00,
  "total": 95.00,
  "status": "pending",
  "delivery_address": "Rua das Flores, 123, Apt 402",
  "delivery_time_min": 30,
  "delivery_time_max": 45,
  "notes": "Entregar na portaria",
  "created_at": "2026-02-17T16:00:00Z",
  "estimated_delivery": "2026-02-17T16:35:00Z"
}
```

---

### GET `/wefood/orders/{order_id}`

**Descrição:** Obtém detalhes de um pedido.

**Autenticação:** Requerida

**Parâmetros:**
- `order_id` (path, required) — UUID do pedido

**Resposta (200):** Retorna order (mesmo formato de POST)

---

### GET `/wefood/orders/`

**Descrição:** Lista pedidos do usuário autenticado.

**Autenticação:** Requerida

**Query Parameters:**
- `status` (optional) — Filtrar por status (`pending`, `confirmed`, `preparing`, `on_the_way`, `delivered`, `cancelled`)
- `skip` (optional) — Pular registros (default: 0)
- `limit` (optional) — Limite (default: 50)

**Resposta (200):**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "restaurant_name": "Pizzaria da Esquina",
    "total": 95.00,
    "status": "on_the_way",
    "created_at": "2026-02-17T16:00:00Z",
    "estimated_delivery": "2026-02-17T16:35:00Z"
  }
]
```

---

### PUT `/wefood/orders/{order_id}/status`

**Descrição:** Atualiza status de um pedido (apenas admin/restaurante).

**Autenticação:** Requerida

**Body (JSON):**
```json
{
  "status": "preparing"
}
```

**Status Válidos:**
- `pending` — Aguardando confirmação
- `confirmed` — Confirmado
- `preparing` — Sendo preparado
- `on_the_way` — A caminho
- `delivered` — Entregue
- `cancelled` — Cancelado

**Resposta (200):** Retorna order atualizado

---

## 📊 Códigos de Status

| Código | Significado |
|--------|-----------|
| **200** | OK — Requisição bem-sucedida |
| **201** | Created — Recurso criado com sucesso |
| **204** | No Content — Sucesso sem resposta |
| **400** | Bad Request — Dados inválidos |
| **401** | Unauthorized — Token ausente/inválido |
| **403** | Forbidden — Sem permissão |
| **404** | Not Found — Recurso não encontrado |
| **409** | Conflict — Recurso já existe |
| **422** | Unprocessable Entity — Validação falhou |
| **429** | Too Many Requests — Rate limit excedido |
| **500** | Internal Server Error — Erro no servidor |
| **503** | Service Unavailable — Serviço indisponível |

---

## ⚠️ Tratamento de Erros

### Formato de Erro Padronizado

```json
{
  "error": "email_already_exists",
  "detail": "O email 'usuario@example.com' já está cadastrado",
  "path": "/auth/register",
  "method": "POST",
  "timestamp": "2026-02-17T16:00:00+00:00"
}
```

### Tipos de Erro

#### Autenticação
- `invalid_token` — Token JWT inválido
- `token_expired` — Token expirou
- `missing_token` — Token ausente no header
- `invalid_credentials` — Email ou senha incorretos

#### Validação
- `validation_error` — Dados não passaram na validação Pydantic
- `invalid_email` — Email inválido
- `email_already_exists` — Email já cadastrado
- `password_too_weak` — Senha muito fraca

#### Rate Limiting
- `rate_limit` — Limite de requisições excedido

#### Negócio
- `email_already_exists` — Email duplicado
- `age_restriction` — Usuário não atende critério de idade
- `invalid_age` — Idade inválida
- `item_not_found` — Item não existe
- `order_not_found` — Pedido não existe

#### Servidor
- `internal_error` — Erro no servidor (nunca expõe detalhes)

---

## 🔗 Exemplo Completo de Fluxo

### 1. Registrar novo usuário

```bash
curl -X POST http://localhost:3033/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "novo@email.com",
    "password": "SenhaSegura123!",
    "nome_completo": "João Silva",
    "bloco": "3",
    "apartamento": "402"
  }'
```

### 2. Fazer login

```bash
curl -X POST http://localhost:3033/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=novo@email.com&password=SenhaSegura123!"
```

Resposta: `{"access_token": "eyJhb...", "token_type": "bearer"}`

### 3. Usar token para acessar endpoint protegido

```bash
curl -X GET http://localhost:3033/users/me \
  -H "Authorization: Bearer eyJhb..."
```

### 4. Criar anúncio no OLXique

```bash
curl -X POST http://localhost:3033/olxique/items/ \
  -H "Authorization: Bearer eyJhb..." \
  -F "title=iPhone 13" \
  -F "description=Celular novo" \
  -F "price=2500" \
  -F "category=celulares_telefonia" \
  -F "condition=seminovo" \
  -F "images=@foto1.jpg" \
  -F "images=@foto2.jpg"
```

---

## 📚 Recursos Adicionais

- [Documentação Swagger](http://localhost:3033/docs)
- [ReDoc](http://localhost:3033/redoc)
- [README Principal](./README.md)

---

**Última atualização:** 17 de fevereiro de 2026
**Versão da API:** 5.0.0
