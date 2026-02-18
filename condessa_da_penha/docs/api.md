# API Documentation - Condessa da Penha

## Visão Geral

A API do ecossistema Condessa da Penha é construída com **FastAPI** e oferece endpoints RESTful para todas as funcionalidades do sistema. A documentação segue os padrões OpenAPI/Swagger.

## Base URL

```
Desenvolvimento: http://localhost:3003
Produção: https://api.condessadapenha.com
```

## Autenticação

### JWT Token
A API utiliza **JWT (JSON Web Tokens)** para autenticação. Todos os endpoints protegidos requerem um token válido no header `Authorization`.

```http
Authorization: Bearer <jwt_token>
```

### Tipos de Usuário
- **morador**: Usuário padrão do condomínio
- **síndico**: Administrador do condomínio  
- **admin**: Super administrador do sistema

## Endpoints de Autenticação

### POST /login
Autentica um usuário e retorna um token JWT.

**Request Body:**
```json
{
  "username": "usuario@email.com",
  "password": "senha123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

**Status Codes:**
- `200`: Login realizado com sucesso
- `401`: Credenciais inválidas
- `422`: Dados de entrada inválidos

### POST /register
Registra um novo usuário no sistema.

**Request Body:**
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

**Response:**
```json
{
  "message": "Usuário criado com sucesso!",
  "email": "usuario@email.com"
}
```

**Status Codes:**
- `201`: Usuário criado com sucesso
- `400`: Email já existe
- `422`: Dados de entrada inválidos

### GET /protected
Endpoint de exemplo para testar autenticação.

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "message": "Acesso autorizado",
  "user": {
    "email": "usuario@email.com",
    "tipo_usuario": "morador"
  }
}
```

## Endpoints do Marketplace (OLXique)

### GET /items
Lista todos os itens disponíveis no marketplace.

**Query Parameters:**
- `category` (optional): Filtrar por categoria
- `limit` (optional): Limite de resultados (default: 50)
- `offset` (optional): Offset para paginação (default: 0)

**Example:**
```http
GET /items?category=eletronicos&limit=10&offset=0
```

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
    "image_path": "/uploads/iphone12.jpg",
    "owner_id": "123e4567-e89b-12d3-a456-426614174000",
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

### GET /items/{item_id}
Busca um item específico por ID.

**Path Parameters:**
- `item_id` (integer): ID do item

**Response:**
```json
{
  "id": 1,
  "title": "iPhone 12",
  "description": "iPhone 12 em excelente estado",
  "price": 2500.00,
  "category": "eletronicos",
  "condition": "seminovo",
  "image_path": "/uploads/iphone12.jpg",
  "owner_id": "123e4567-e89b-12d3-a456-426614174000",
  "created_at": "2024-01-15T10:30:00Z",
  "owner": {
    "nome_completo": "João Silva",
    "bloco": "A",
    "apartamento": "101"
  }
}
```

### POST /items
Cria um novo item no marketplace.

**Headers:**
```http
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Request Body (Form Data):**
```
title: "iPhone 12"
description: "iPhone 12 em excelente estado"
price: 2500.00
category: "eletronicos"
condition: "seminovo"
image: <file>
```

**Response:**
```json
{
  "id": 1,
  "title": "iPhone 12",
  "description": "iPhone 12 em excelente estado",
  "price": 2500.00,
  "category": "eletronicos",
  "condition": "seminovo",
  "image_path": "/uploads/iphone12.jpg",
  "owner_id": "123e4567-e89b-12d3-a456-426614174000",
  "created_at": "2024-01-15T10:30:00Z"
}
```

**Status Codes:**
- `201`: Item criado com sucesso
- `401`: Token inválido ou expirado
- `422`: Dados de entrada inválidos

### PUT /items/{item_id}
Atualiza um item existente.

**Headers:**
```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "iPhone 12 Pro",
  "description": "iPhone 12 Pro em excelente estado",
  "price": 2800.00,
  "category": "eletronicos",
  "condition": "seminovo"
}
```

**Response:**
```json
{
  "id": 1,
  "title": "iPhone 12 Pro",
  "description": "iPhone 12 Pro em excelente estado",
  "price": 2800.00,
  "category": "eletronicos",
  "condition": "seminovo",
  "image_path": "/uploads/iphone12.jpg",
  "owner_id": "123e4567-e89b-12d3-a456-426614174000",
  "created_at": "2024-01-15T10:30:00Z"
}
```

### DELETE /items/{item_id}
Remove um item do marketplace.

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "message": "Item removido com sucesso"
}
```

**Status Codes:**
- `200`: Item removido com sucesso
- `401`: Token inválido ou expirado
- `403`: Usuário não tem permissão para remover este item
- `404`: Item não encontrado

## Modelos de Dados

### User
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "email": "usuario@email.com",
  "nome_completo": "João Silva",
  "bloco": "A",
  "apartamento": "101",
  "telefone": "11999999999",
  "tipo_usuario": "morador",
  "is_active": true,
  "is_admin": false,
  "data_criacao": "2024-01-15T10:30:00Z"
}
```

### Item
```json
{
  "id": 1,
  "title": "iPhone 12",
  "description": "iPhone 12 em excelente estado",
  "price": 2500.00,
  "category": "eletronicos",
  "condition": "seminovo",
  "image_path": "/uploads/iphone12.jpg",
  "owner_id": "123e4567-e89b-12d3-a456-426614174000",
  "created_at": "2024-01-15T10:30:00Z"
}
```

## Enums e Constantes

### Categorias de Itens
```json
{
  "eletronicos": "Eletrônicos",
  "moveis": "Móveis",
  "roupas": "Roupas",
  "livros": "Livros",
  "esportes": "Esportes",
  "casa": "Casa e Jardim",
  "outros": "Outros"
}
```

### Condições de Itens
```json
{
  "novo": "Novo",
  "seminovo": "Seminovo",
  "usado": "Usado",
  "recondicionado": "Recondicionado",
  "avariado": "Avariado"
}
```

## Códigos de Status HTTP

### Sucesso
- `200 OK`: Operação realizada com sucesso
- `201 Created`: Recurso criado com sucesso
- `204 No Content`: Operação realizada sem retorno de conteúdo

### Erro do Cliente
- `400 Bad Request`: Dados de entrada inválidos
- `401 Unauthorized`: Token inválido ou expirado
- `403 Forbidden`: Usuário não tem permissão
- `404 Not Found`: Recurso não encontrado
- `422 Unprocessable Entity`: Dados de entrada inválidos (validação)

### Erro do Servidor
- `500 Internal Server Error`: Erro interno do servidor
- `503 Service Unavailable`: Serviço temporariamente indisponível

## Exemplos de Uso

### JavaScript (Axios)
```javascript
// Configuração da API
const api = axios.create({
  baseURL: 'http://localhost:3003',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Login
const login = async (credentials) => {
  const response = await api.post('/login', credentials);
  localStorage.setItem('token', response.data.access_token);
  return response.data;
};

// Buscar itens
const getItems = async () => {
  const response = await api.get('/items');
  return response.data;
};

// Criar item
const createItem = async (itemData) => {
  const formData = new FormData();
  formData.append('title', itemData.title);
  formData.append('description', itemData.description);
  formData.append('price', itemData.price);
  formData.append('category', itemData.category);
  formData.append('condition', itemData.condition);
  formData.append('image', itemData.image);
  
  const response = await api.post('/items', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};
```

### Python (Requests)
```python
import requests

# Configuração
BASE_URL = 'http://localhost:3003'
token = None

# Login
def login(email, password):
    response = requests.post(f'{BASE_URL}/login', data={
        'username': email,
        'password': password
    })
    if response.status_code == 200:
        global token
        token = response.json()['access_token']
        return response.json()
    return None

# Headers com token
def get_headers():
    return {
        'Authorization': f'Bearer {token}',
        'Content-Type': 'application/json'
    }

# Buscar itens
def get_items():
    response = requests.get(f'{BASE_URL}/items', headers=get_headers())
    return response.json()

# Criar item
def create_item(item_data):
    response = requests.post(f'{BASE_URL}/items', 
                           json=item_data, 
                           headers=get_headers())
    return response.json()
```

## Rate Limiting

A API implementa rate limiting para prevenir abuso:

- **100 requests/minuto** por IP
- **1000 requests/hora** por usuário autenticado
- Headers de resposta:
  - `X-RateLimit-Limit`: Limite de requests
  - `X-RateLimit-Remaining`: Requests restantes
  - `X-RateLimit-Reset`: Timestamp de reset

## Webhooks

### Eventos Disponíveis
- `item.created`: Novo item criado
- `item.updated`: Item atualizado
- `item.deleted`: Item removido
- `user.registered`: Novo usuário registrado

### Configuração de Webhook
```json
{
  "url": "https://your-app.com/webhook",
  "events": ["item.created", "item.updated"],
  "secret": "your-webhook-secret"
}
```

## Documentação Interativa

A API inclui documentação interativa via Swagger UI:

- **Swagger UI**: `http://localhost:3003/docs`
- **ReDoc**: `http://localhost:3003/redoc`
- **OpenAPI JSON**: `http://localhost:3003/openapi.json`

## Suporte e Contato

Para dúvidas sobre a API ou reportar problemas:

- **Email**: api@condessadapenha.com
- **Documentação**: [docs.condessadapenha.com](https://docs.condessadapenha.com)
- **Status**: [status.condessadapenha.com](https://status.condessadapenha.com)
