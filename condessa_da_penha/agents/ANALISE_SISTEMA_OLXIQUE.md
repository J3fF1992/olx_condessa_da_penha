# 📊 Análise Completa do Sistema OLXique

## 🎯 Visão Geral

Este documento apresenta uma análise completa do sistema OLXique (marketplace) do Condomínio Condessa da Penha, incluindo frontend, backend e estrutura de banco de dados.

---

## 🏗️ Arquitetura Atual

### Frontend
- **Framework**: React 18.2.0 com Vite
- **Estilização**: Tailwind CSS
- **Roteamento**: React Router DOM v7
- **Estado**: Context API + LocalStorage
- **HTTP Client**: Axios
- **Formulários**: React Hook Form + Zod

### Backend
- **Framework**: FastAPI 0.115.8
- **ORM**: SQLAlchemy 2.0.38 (async)
- **Banco de Dados**: PostgreSQL (via asyncpg)
- **Autenticação**: JWT (python-jose)
- **Upload de Arquivos**: python-multipart
- **Servidor**: Uvicorn

---

## 📦 Estrutura de Banco de Dados

### 1. Tabela `moradores` (Usuários)

```sql
CREATE TABLE moradores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR UNIQUE NOT NULL,
    hashed_password VARCHAR NOT NULL,
    bloco VARCHAR,
    apartamento VARCHAR,
    telefone VARCHAR,
    tipo_usuario VARCHAR NOT NULL DEFAULT 'morador',
    nome_completo VARCHAR NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    is_admin BOOLEAN NOT NULL DEFAULT false,
    data_criacao TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    data_atualizacao TIMESTAMP WITH TIME ZONE
);
```

**Campos Principais:**
- `id`: UUID único do usuário
- `email`: Email único para login
- `nome_completo`: Nome completo do morador
- `bloco` / `apartamento`: Localização no condomínio
- `is_admin`: Flag para administradores
- `tipo_usuario`: Tipo de usuário (morador, admin, etc)

**Relacionamentos:**
- 1:N com `items` (um usuário pode ter vários anúncios)
- 1:N com `olxique_favorites` (um usuário pode favoritar vários itens)

---

### 2. Tabela `items` (Produtos/Anúncios)

```sql
CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description VARCHAR(500) NOT NULL,
    price FLOAT NOT NULL,
    category VARCHAR(64) NOT NULL DEFAULT 'outros',
    condition item_condition NOT NULL DEFAULT 'usado',
    image_path VARCHAR NOT NULL,
    views_count INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    contact_whatsapp VARCHAR(20),
    contact_internal BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    owner_id UUID NOT NULL REFERENCES moradores(id)
);
```

**Campos Principais:**
- `title`: Título do anúncio (máx 100 caracteres)
- `description`: Descrição detalhada (máx 500 caracteres)
- `price`: Preço do produto (float)
- `category`: Categoria do produto (ver categorias abaixo)
- `condition`: Condição do produto (novo, seminovo, usado, recondicionado, avariado)
- `image_path`: Caminho da imagem principal
- `views_count`: Contador de visualizações
- `is_active`: Status do anúncio (ativo/pausado)
- `contact_whatsapp`: WhatsApp do vendedor (opcional)
- `contact_internal`: Permite chat interno

**Relacionamentos:**
- N:1 com `moradores` (muitos anúncios pertencem a um usuário)
- 1:N com `olxique_images` (um anúncio pode ter várias imagens)
- 1:N com `olxique_favorites` (um anúncio pode ser favoritado por vários usuários)

**Índices:**
- `ix_items_owner_created`: (owner_id, created_at)
- `ix_items_category_created`: (category, created_at)

---

### 3. Tabela `olxique_images` (Imagens Múltiplas)

```sql
CREATE TABLE olxique_images (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    image_path VARCHAR NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
```

**Campos Principais:**
- `item_id`: Referência ao anúncio
- `image_path`: Caminho da imagem
- `order`: Ordem da imagem (0 = principal, 1, 2, ...)
- `created_at`: Data de criação

**Características:**
- Suporte para até 8 imagens por anúncio
- Primeira imagem (order=0) é a principal
- Imagens adicionais são armazenadas aqui
- CASCADE DELETE: ao deletar item, imagens são removidas automaticamente

**Índices:**
- `ix_itemimages_item_order`: (item_id, order)

---

### 4. Tabela `olxique_favorites` (Favoritos)

```sql
CREATE TABLE olxique_favorites (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES moradores(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, item_id)
);
```

**Campos Principais:**
- `item_id`: Referência ao anúncio favoritado
- `user_id`: Referência ao usuário que favoritou
- `created_at`: Data em que foi favoritado

**Características:**
- Constraint UNIQUE: um usuário não pode favoritar o mesmo item duas vezes
- CASCADE DELETE: ao deletar item ou usuário, favoritos são removidos

**Índices:**
- `ix_favorites_user_created`: (user_id, created_at)
- `ix_favorites_unique`: (user_id, item_id) UNIQUE

---

## 📋 Categorias Disponíveis

O sistema suporta as seguintes categorias (definidas no enum `Categoria`):

1. **imoveis** - Imóveis
2. **autos** - Automóveis
3. **autopecas** - Autopeças
4. **celulares_telefonia** - Celulares e Telefonia
5. **casa_decoracao_utensilios** - Casa, Decoração e Utensílios
6. **esportes_fitness** - Esportes e Fitness
7. **servicos** - Serviços
8. **moda_beleza** - Moda e Beleza
9. **artigos_infantis** - Artigos Infantis
10. **animais_estimacao** - Animais de Estimação
11. **musica_hobbies** - Música e Hobbies
12. **agro_industria** - Agro e Indústria
13. **vagas_emprego** - Vagas de Emprego
14. **comercio** - Comércio
15. **cameras_drones** - Câmeras e Drones
16. **games** - Games
17. **tvs_video** - TVs e Vídeo
18. **audio** - Áudio
19. **informatica** - Informática
20. **eletro** - Eletrodomésticos
21. **moveis** - Móveis
22. **materiais_construcao** - Materiais de Construção
23. **escritorio_home_office** - Escritório e Home Office
24. **outros** - Outros

---

## 🔌 Endpoints da API

### Base URL: `http://localhost:3003/olxique/items`

### 1. Criar Anúncio
```
POST /items/
Content-Type: multipart/form-data
Authorization: Bearer <token>

Body:
- title: string (3-50 caracteres)
- description: string (10-500 caracteres)
- price: float (> 0)
- category: Categoria enum
- condition: CondicaoItem enum
- contact_whatsapp: string (opcional)
- contact_internal: boolean
- images: File[] (1-8 imagens, máx 5MB cada, JPG/PNG)
```

### 2. Listar Anúncios
```
GET /items/
Query Parameters:
- category?: Categoria
- condition?: string (novo|seminovo|usado|recondicionado|avariado|any)
- min_price?: float
- max_price?: float
- search?: string
- sort?: string (recentes|preco_asc|preco_desc)
- page?: int (default: 1)
- page_size?: int (default: 20, máx: 50)
```

### 3. Detalhes do Anúncio
```
GET /items/{item_id}
Authorization: Bearer <token> (opcional)

Retorna:
- Dados completos do item
- Lista de imagens
- Informações do vendedor
- is_favorited: boolean
- is_owner: boolean
- Incrementa views_count automaticamente
```

### 4. Atualizar Anúncio
```
PATCH /items/{item_id}
Content-Type: multipart/form-data
Authorization: Bearer <token>

Body (todos opcionais):
- title?: string
- description?: string
- price?: float
- category?: Categoria
- condition?: CondicaoItem
- contact_whatsapp?: string
- contact_internal?: boolean
- is_active?: boolean
- image?: File (substitui imagem principal)
```

### 5. Pausar/Ativar Anúncio
```
PUT /items/{item_id}/pause?is_active=true|false
Authorization: Bearer <token>
```

### 6. Deletar Anúncio
```
DELETE /items/{item_id}
Authorization: Bearer <token>
```

### 7. Favoritar/Desfavoritar
```
POST /items/{item_id}/favorite
Authorization: Bearer <token>

Retorna:
{
  "is_favorited": boolean
}
```

### 8. Meus Anúncios
```
GET /items/my/items
Authorization: Bearer <token>
Query Parameters:
- status_filter?: string (active|paused|all)
- page?: int
- page_size?: int
```

### 9. Meus Favoritos
```
GET /items/my/favorites
Authorization: Bearer <token>
Query Parameters:
- page?: int
- page_size?: int
```

---

## 🎨 Frontend - Páginas e Componentes

### Páginas Principais

1. **OLXiqueHomePage.jsx**
   - Página inicial com listagem de produtos
   - Busca e filtros
   - Seções: Mais procurados, Recentes, por Categoria

2. **CreateAdPage.jsx**
   - Formulário de criação de anúncio
   - Upload de múltiplas imagens (1-8)
   - Validações completas
   - Feedback visual

3. **ProductDetailPage.jsx**
   - Detalhes completos do produto
   - Galeria de imagens com lightbox
   - Informações do vendedor
   - Botões de contato
   - Sistema de favoritos

4. **MyAdsPage.jsx**
   - Gerenciamento de anúncios do usuário
   - Filtros: Todos/Ativos/Pausados
   - Ações: Ver, Pausar/Ativar, Deletar
   - Estatísticas (visualizações)

5. **FavoritesPage.jsx**
   - Lista de produtos favoritados
   - Remoção de favoritos
   - Navegação rápida

### Componentes Reutilizáveis

1. **ImageUploader.jsx** - Upload com drag & drop
2. **AdForm.jsx** - Formulário de anúncio
3. **ImageGallery.jsx** - Galeria com lightbox
4. **SellerInfo.jsx** - Card de informações do vendedor
5. **ProductCard.jsx** - Card de produto
6. **SideMenu.jsx** - Menu lateral com filtros
7. **CategoriesSection.jsx** - Seção de categorias

---

## 🔐 Autenticação e Segurança

### Autenticação JWT
- Token armazenado no localStorage do frontend
- Token enviado no header: `Authorization: Bearer <token>`
- Validação automática via `get_current_user_from_token`

### Permissões
- **Dono do anúncio**: Pode editar, pausar, deletar seus próprios anúncios
- **Admin**: Pode deletar qualquer anúncio
- **Usuários autenticados**: Podem criar anúncios e favoritar
- **Usuários não autenticados**: Podem apenas visualizar

### Validações
- **Imagens**: Máx 5MB, apenas JPG/PNG, máx 8 imagens
- **Título**: 3-50 caracteres
- **Descrição**: 10-500 caracteres
- **Preço**: Deve ser > 0
- **Categoria**: Deve ser uma categoria válida
- **Condição**: Deve ser uma condição válida

---

## 📁 Estrutura de Arquivos

### Backend
```
backend/security/
├── main.py                          # Aplicação FastAPI principal
├── app/
│   ├── database/
│   │   ├── setup.py                 # Configuração do banco
│   │   ├── homepage/
│   │   │   └── models_home.py       # Modelos SQLAlchemy
│   │   └── schemas/
│   │       └── homepage/olxique/
│   │           └── schemas.py        # Schemas Pydantic
│   ├── route/
│   │   └── homepage/olxique/
│   │       └── items.py             # Rotas da API
│   └── services/
│       └── crud.py                  # Funções CRUD
└── migrations/
    └── 001_add_olxique_improvements.sql
```

### Frontend
```
front/app/src/components/olxique/
├── OLXiqueHomePage.jsx
├── CreateAdPage.jsx
├── ProductDetailPage.jsx
├── MyAdsPage.jsx
├── FavoritesPage.jsx
└── components/
    ├── ImageUploader.jsx
    ├── AdForm.jsx
    ├── ImageGallery.jsx
    ├── SellerInfo.jsx
    ├── ProductCard.jsx
    └── ...
```

---

## 🚀 Melhorias Sugeridas

### 1. Sistema de Categorias Hierárquicas
- Criar tabela `categories` para gerenciar categorias dinamicamente
- Suporte para subcategorias
- Ícones e descrições por categoria

### 2. Sistema de Avaliações
- Tabela `reviews` para avaliações de vendedores
- Sistema de rating (1-5 estrelas)
- Comentários em transações

### 3. Sistema de Mensagens/Chat
- Tabela `messages` para chat interno
- Notificações em tempo real
- Histórico de conversas

### 4. Sistema de Denúncias
- Tabela `reports` para denúncias de anúncios
- Moderação de conteúdo
- Status de denúncia (pendente, resolvida, rejeitada)

### 5. Analytics e Estatísticas
- Dashboard para vendedores
- Métricas de visualizações, favoritos, contatos
- Relatórios de vendas

### 6. Sistema de Busca Avançada
- Busca por tags
- Filtros salvos
- Histórico de buscas

---

## 📊 Métricas e Performance

### Índices Criados
- `ix_items_owner_created`: Otimiza busca por dono e data
- `ix_items_category_created`: Otimiza busca por categoria e data
- `ix_itemimages_item_order`: Otimiza busca de imagens
- `ix_favorites_user_created`: Otimiza busca de favoritos
- `ix_favorites_unique`: Garante unicidade de favoritos

### Otimizações
- Paginação em todas as listagens
- Lazy loading de imagens
- Cache de categorias (futuro)
- CDN para imagens (futuro)

---

## ✅ Checklist de Funcionalidades

### Backend
- [x] CRUD completo de anúncios
- [x] Upload de múltiplas imagens
- [x] Sistema de favoritos
- [x] Filtros e ordenação
- [x] Paginação
- [x] Contador de visualizações
- [x] Pausar/ativar anúncios
- [x] Autenticação e autorização
- [x] Validações robustas

### Frontend
- [x] Página inicial com listagem
- [x] Criação de anúncios
- [x] Detalhes do produto
- [x] Gerenciamento de anúncios
- [x] Sistema de favoritos
- [x] Busca e filtros
- [x] Upload de imagens
- [x] Galeria de imagens
- [x] Responsividade mobile

---

## 📝 Conclusão

O sistema OLXique está **bem estruturado** e **funcional**, com:

✅ Arquitetura moderna (FastAPI + React)  
✅ Banco de dados normalizado  
✅ API RESTful completa  
✅ Frontend responsivo e moderno  
✅ Sistema de autenticação  
✅ Upload de múltiplas imagens  
✅ Sistema de favoritos  
✅ Filtros e busca avançada  

**Próximos passos sugeridos:**
1. Implementar sistema de categorias dinâmico
2. Adicionar sistema de avaliações
3. Implementar chat interno
4. Adicionar analytics e dashboard
5. Sistema de notificações

---

**Última atualização:** Janeiro 2025  
**Versão do sistema:** 5.0.0
