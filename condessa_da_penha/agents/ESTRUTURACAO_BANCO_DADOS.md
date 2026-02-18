# 🗄️ Estruturação do Banco de Dados - OLXique

## 📋 Visão Geral

Este documento apresenta a estruturação completa do banco de dados para o sistema OLXique, incluindo tabelas, relacionamentos, índices e sugestões de melhorias.

---

## 🏗️ Estrutura Atual do Banco de Dados

### Diagrama de Relacionamentos

```
┌─────────────┐         ┌──────────────┐
│  moradores  │────────<│    items     │
│  (Users)    │   1:N   │  (Products)   │
└─────────────┘         └──────────────┘
     │                        │
     │                        │ 1:N
     │                        │
     │                   ┌──────────────┐
     │                   │olxique_images│
     │                   │  (Images)    │
     │                   └──────────────┘
     │                        │
     │                        │ 1:N
     │                        │
     └────────────────────────┘
              │
              │ N:M
              │
     ┌──────────────┐
     │olxique_favorites│
     │  (Favorites)   │
     └──────────────┘
```

---

## 📊 Tabelas Detalhadas

### 1. Tabela `moradores` (Usuários)

**Propósito:** Armazena informações dos moradores do condomínio que podem criar anúncios.

```sql
CREATE TABLE moradores (
    -- Identificação
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    
    -- Informações Pessoais
    nome_completo VARCHAR(255) NOT NULL,
    telefone VARCHAR(20),
    
    -- Localização no Condomínio
    bloco VARCHAR(10),
    apartamento VARCHAR(10),
    
    -- Permissões e Status
    tipo_usuario VARCHAR(50) NOT NULL DEFAULT 'morador',
    is_active BOOLEAN NOT NULL DEFAULT true,
    is_admin BOOLEAN NOT NULL DEFAULT false,
    
    -- Timestamps
    data_criacao TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    data_atualizacao TIMESTAMP WITH TIME ZONE,
    
    -- Índices
    CONSTRAINT uq_moradores_email UNIQUE (email)
);

CREATE INDEX idx_moradores_email ON moradores(email);
CREATE INDEX idx_moradores_active ON moradores(is_active);
```

**Campos Importantes:**
- `id`: UUID único para cada usuário
- `email`: Email único usado para login
- `nome_completo`: Nome completo do morador
- `bloco` / `apartamento`: Identificação da unidade no condomínio
- `is_admin`: Flag para administradores (podem moderar conteúdo)
- `tipo_usuario`: Tipo de usuário (morador, admin, síndico, etc)

**Relacionamentos:**
- Um usuário pode ter **múltiplos anúncios** (1:N com `items`)
- Um usuário pode favoritar **múltiplos produtos** (N:M com `items` via `olxique_favorites`)

---

### 2. Tabela `items` (Produtos/Anúncios)

**Propósito:** Armazena os anúncios de produtos criados pelos moradores.

```sql
-- Enum para condições do produto
CREATE TYPE item_condition AS ENUM (
    'novo',
    'seminovo',
    'usado',
    'recondicionado',
    'avariado'
);

CREATE TABLE items (
    -- Identificação
    id SERIAL PRIMARY KEY,
    
    -- Informações Básicas
    title VARCHAR(100) NOT NULL,
    description VARCHAR(500) NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price > 0),
    
    -- Categorização
    category VARCHAR(64) NOT NULL DEFAULT 'outros',
    condition item_condition NOT NULL DEFAULT 'usado',
    
    -- Mídia
    image_path VARCHAR(500) NOT NULL,  -- Imagem principal
    
    -- Estatísticas
    views_count INTEGER NOT NULL DEFAULT 0,
    
    -- Status
    is_active BOOLEAN NOT NULL DEFAULT true,
    
    -- Contato
    contact_whatsapp VARCHAR(20),
    contact_internal BOOLEAN NOT NULL DEFAULT true,
    
    -- Relacionamentos
    owner_id UUID NOT NULL REFERENCES moradores(id) ON DELETE CASCADE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE,
    
    -- Constraints
    CONSTRAINT chk_price_positive CHECK (price > 0),
    CONSTRAINT chk_title_length CHECK (LENGTH(title) >= 3 AND LENGTH(title) <= 100),
    CONSTRAINT chk_description_length CHECK (LENGTH(description) >= 10 AND LENGTH(description) <= 500)
);

-- Índices para Performance
CREATE INDEX idx_items_owner ON items(owner_id);
CREATE INDEX idx_items_category ON items(category);
CREATE INDEX idx_items_active ON items(is_active);
CREATE INDEX idx_items_created ON items(created_at DESC);
CREATE INDEX idx_items_price ON items(price);
CREATE INDEX idx_items_owner_created ON items(owner_id, created_at DESC);
CREATE INDEX idx_items_category_created ON items(category, created_at DESC);
CREATE INDEX idx_items_title_search ON items USING gin(to_tsvector('portuguese', title));
CREATE INDEX idx_items_description_search ON items USING gin(to_tsvector('portuguese', description));
```

**Campos Importantes:**
- `title`: Título do anúncio (3-100 caracteres)
- `description`: Descrição detalhada (10-500 caracteres)
- `price`: Preço do produto (decimal com 2 casas)
- `category`: Categoria do produto (ver lista de categorias)
- `condition`: Condição física do produto
- `image_path`: Caminho da imagem principal
- `views_count`: Contador de visualizações
- `is_active`: Status do anúncio (true = ativo, false = pausado)
- `contact_whatsapp`: WhatsApp do vendedor (opcional)
- `contact_internal`: Permite contato via chat interno

**Relacionamentos:**
- Pertence a um **usuário** (N:1 com `moradores`)
- Pode ter **múltiplas imagens** (1:N com `olxique_images`)
- Pode ser **favoritado por vários usuários** (N:M com `moradores` via `olxique_favorites`)

**Índices:**
- `idx_items_owner`: Busca rápida por dono
- `idx_items_category`: Busca rápida por categoria
- `idx_items_active`: Filtro de anúncios ativos
- `idx_items_created`: Ordenação por data
- `idx_items_price`: Ordenação por preço
- `idx_items_owner_created`: Busca de anúncios do usuário ordenados
- `idx_items_category_created`: Busca por categoria ordenada
- `idx_items_title_search`: Busca full-text no título (PostgreSQL GIN)
- `idx_items_description_search`: Busca full-text na descrição (PostgreSQL GIN)

---

### 3. Tabela `olxique_images` (Imagens Múltiplas)

**Propósito:** Armazena imagens adicionais dos anúncios (além da principal).

```sql
CREATE TABLE olxique_images (
    -- Identificação
    id SERIAL PRIMARY KEY,
    
    -- Relacionamento
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    
    -- Mídia
    image_path VARCHAR(500) NOT NULL,
    
    -- Ordenação
    "order" INTEGER NOT NULL DEFAULT 0 CHECK ("order" >= 0 AND "order" < 8),
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT chk_order_range CHECK ("order" >= 0 AND "order" < 8)
);

-- Índices
CREATE INDEX idx_itemimages_item ON olxique_images(item_id);
CREATE INDEX idx_itemimages_item_order ON olxique_images(item_id, "order");
```

**Campos Importantes:**
- `item_id`: Referência ao anúncio
- `image_path`: Caminho da imagem no servidor
- `order`: Ordem da imagem (0-7, onde 0 é a primeira adicional)
- `created_at`: Data de upload

**Características:**
- Suporte para até **8 imagens por anúncio** (1 principal + 7 adicionais)
- A imagem principal está em `items.image_path`
- Imagens adicionais são armazenadas aqui
- **CASCADE DELETE**: Ao deletar um anúncio, todas as imagens são removidas automaticamente

**Índices:**
- `idx_itemimages_item`: Busca rápida de imagens por anúncio
- `idx_itemimages_item_order`: Ordenação eficiente das imagens

---

### 4. Tabela `olxique_favorites` (Favoritos)

**Propósito:** Armazena os produtos favoritados pelos usuários.

```sql
CREATE TABLE olxique_favorites (
    -- Identificação
    id SERIAL PRIMARY KEY,
    
    -- Relacionamentos
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES moradores(id) ON DELETE CASCADE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT uq_favorites_user_item UNIQUE (user_id, item_id)
);

-- Índices
CREATE INDEX idx_favorites_user ON olxique_favorites(user_id);
CREATE INDEX idx_favorites_item ON olxique_favorites(item_id);
CREATE INDEX idx_favorites_user_created ON olxique_favorites(user_id, created_at DESC);
CREATE UNIQUE INDEX idx_favorites_unique ON olxique_favorites(user_id, item_id);
```

**Campos Importantes:**
- `item_id`: Referência ao anúncio favoritado
- `user_id`: Referência ao usuário que favoritou
- `created_at`: Data em que foi favoritado

**Características:**
- **Constraint UNIQUE**: Um usuário não pode favoritar o mesmo produto duas vezes
- **CASCADE DELETE**: Ao deletar anúncio ou usuário, favoritos são removidos automaticamente

**Índices:**
- `idx_favorites_user`: Busca rápida de favoritos por usuário
- `idx_favorites_item`: Busca rápida de usuários que favoritaram um item
- `idx_favorites_user_created`: Ordenação de favoritos por data
- `idx_favorites_unique`: Garante unicidade (evita duplicatas)

---

## 🔄 Relacionamentos Entre Tabelas

### Relacionamento 1:N (Um para Muitos)

**moradores → items**
- Um usuário pode criar múltiplos anúncios
- Foreign Key: `items.owner_id` → `moradores.id`
- CASCADE DELETE: Ao deletar usuário, seus anúncios são removidos

**items → olxique_images**
- Um anúncio pode ter múltiplas imagens
- Foreign Key: `olxique_images.item_id` → `items.id`
- CASCADE DELETE: Ao deletar anúncio, imagens são removidas

### Relacionamento N:M (Muitos para Muitos)

**moradores ↔ items** (via `olxique_favorites`)
- Um usuário pode favoritar múltiplos produtos
- Um produto pode ser favoritado por múltiplos usuários
- Tabela intermediária: `olxique_favorites`
- Foreign Keys:
  - `olxique_favorites.user_id` → `moradores.id`
  - `olxique_favorites.item_id` → `items.id`
- CASCADE DELETE: Ao deletar usuário ou anúncio, favoritos são removidos

---

## 📈 Melhorias Sugeridas

### 1. Sistema de Categorias Dinâmico

**Problema Atual:** Categorias são hardcoded no código (enum).

**Solução:** Criar tabela de categorias para gerenciamento dinâmico.

```sql
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(64) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50),  -- Nome do ícone (ex: "📱", "🪑")
    parent_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Atualizar items para usar foreign key
ALTER TABLE items 
ADD COLUMN category_id INTEGER REFERENCES categories(id),
ADD CONSTRAINT chk_items_category CHECK (
    (category IS NULL AND category_id IS NOT NULL) OR
    (category IS NOT NULL AND category_id IS NULL)
);
```

**Benefícios:**
- Categorias podem ser adicionadas/removidas sem alterar código
- Suporte para subcategorias (hierarquia)
- Ícones e descrições personalizadas
- Ordenação customizável

---

### 2. Sistema de Avaliações e Reviews

**Nova Tabela:** `item_reviews`

```sql
CREATE TABLE item_reviews (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    reviewer_id UUID NOT NULL REFERENCES moradores(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    is_verified_purchase BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT uq_review_user_item UNIQUE (reviewer_id, item_id)
);

CREATE INDEX idx_reviews_item ON item_reviews(item_id);
CREATE INDEX idx_reviews_reviewer ON item_reviews(reviewer_id);
CREATE INDEX idx_reviews_rating ON item_reviews(rating);
```

**Benefícios:**
- Sistema de avaliação de vendedores
- Comentários em transações
- Rating médio calculado
- Verificação de compra (futuro)

---

### 3. Sistema de Mensagens/Chat

**Nova Tabela:** `messages`

```sql
CREATE TABLE messages (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES moradores(id) ON DELETE CASCADE,
    receiver_id UUID NOT NULL REFERENCES moradores(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    
    CONSTRAINT chk_message_different_users CHECK (sender_id != receiver_id)
);

CREATE INDEX idx_messages_item ON messages(item_id);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id);
CREATE INDEX idx_messages_unread ON messages(receiver_id, is_read) WHERE is_read = false;
```

**Benefícios:**
- Chat interno entre comprador e vendedor
- Notificações de mensagens não lidas
- Histórico de conversas
- Contexto do anúncio (item_id)

---

### 4. Sistema de Denúncias

**Nova Tabela:** `reports`

```sql
CREATE TYPE report_status AS ENUM ('pending', 'reviewing', 'resolved', 'rejected');
CREATE TYPE report_type AS ENUM ('spam', 'fraud', 'inappropriate', 'other');

CREATE TABLE reports (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    reporter_id UUID NOT NULL REFERENCES moradores(id) ON DELETE CASCADE,
    report_type report_type NOT NULL,
    description TEXT NOT NULL,
    status report_status NOT NULL DEFAULT 'pending',
    admin_notes TEXT,
    reviewed_by UUID REFERENCES moradores(id),
    reviewed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reports_item ON reports(item_id);
CREATE INDEX idx_reports_reporter ON reports(reporter_id);
CREATE INDEX idx_reports_status ON reports(status) WHERE status = 'pending';
```

**Benefícios:**
- Sistema de moderação de conteúdo
- Rastreamento de denúncias
- Histórico de ações de moderação
- Status de resolução

---

### 5. Sistema de Tags

**Novas Tabelas:** `tags` e `item_tags`

```sql
CREATE TABLE tags (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL,
    color VARCHAR(7),  -- Cor hex (ex: "#FF5400")
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE item_tags (
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (item_id, tag_id)
);

CREATE INDEX idx_item_tags_item ON item_tags(item_id);
CREATE INDEX idx_item_tags_tag ON item_tags(tag_id);
```

**Benefícios:**
- Tags personalizadas para produtos
- Busca por tags
- Categorização flexível
- Filtros avançados

---

## 🔍 Queries Úteis

### Buscar Anúncios com Imagens

```sql
SELECT 
    i.*,
    u.nome_completo as owner_name,
    u.bloco,
    u.apartamento,
    ARRAY_AGG(
        json_build_object(
            'id', img.id,
            'path', img.image_path,
            'order', img."order"
        ) ORDER BY img."order"
    ) FILTER (WHERE img.id IS NOT NULL) as images
FROM items i
LEFT JOIN moradores u ON i.owner_id = u.id
LEFT JOIN olxique_images img ON i.id = img.item_id
WHERE i.is_active = true
GROUP BY i.id, u.id
ORDER BY i.created_at DESC;
```

### Contar Favoritos por Anúncio

```sql
SELECT 
    i.id,
    i.title,
    COUNT(f.id) as favorites_count
FROM items i
LEFT JOIN olxique_favorites f ON i.id = f.item_id
GROUP BY i.id
ORDER BY favorites_count DESC;
```

### Buscar Anúncios Favoritados por Usuário

```sql
SELECT 
    i.*,
    f.created_at as favorited_at
FROM items i
INNER JOIN olxique_favorites f ON i.id = f.item_id
WHERE f.user_id = :user_id
ORDER BY f.created_at DESC;
```

### Estatísticas do Usuário

```sql
SELECT 
    COUNT(DISTINCT i.id) as total_ads,
    COUNT(DISTINCT CASE WHEN i.is_active THEN i.id END) as active_ads,
    SUM(i.views_count) as total_views,
    COUNT(DISTINCT f.item_id) as total_favorites_received
FROM moradores u
LEFT JOIN items i ON u.id = i.owner_id
LEFT JOIN olxique_favorites f ON i.id = f.item_id
WHERE u.id = :user_id
GROUP BY u.id;
```

---

## 📊 Índices e Performance

### Índices Existentes

✅ **moradores**
- `idx_moradores_email`: Busca rápida por email
- `idx_moradores_active`: Filtro de usuários ativos

✅ **items**
- `idx_items_owner`: Busca por dono
- `idx_items_category`: Busca por categoria
- `idx_items_active`: Filtro de anúncios ativos
- `idx_items_created`: Ordenação por data
- `idx_items_price`: Ordenação por preço
- `idx_items_owner_created`: Busca combinada (dono + data)
- `idx_items_category_created`: Busca combinada (categoria + data)
- `idx_items_title_search`: Full-text search no título
- `idx_items_description_search`: Full-text search na descrição

✅ **olxique_images**
- `idx_itemimages_item`: Busca de imagens por anúncio
- `idx_itemimages_item_order`: Ordenação de imagens

✅ **olxique_favorites**
- `idx_favorites_user`: Busca de favoritos por usuário
- `idx_favorites_item`: Busca de usuários que favoritaram
- `idx_favorites_user_created`: Ordenação de favoritos
- `idx_favorites_unique`: Unicidade (constraint)

### Otimizações Recomendadas

1. **Particionamento de Tabelas** (para grandes volumes)
   - Particionar `items` por `created_at` (mensal/anual)
   - Particionar `olxique_images` por `item_id`

2. **Materialized Views** (para relatórios)
   - View materializada de estatísticas por categoria
   - View materializada de top vendedores

3. **Cache de Queries**
   - Cache de categorias (Redis)
   - Cache de anúncios populares

---

## ✅ Checklist de Estruturação

### Tabelas Principais
- [x] `moradores` - Usuários do sistema
- [x] `items` - Anúncios de produtos
- [x] `olxique_images` - Imagens múltiplas
- [x] `olxique_favorites` - Sistema de favoritos

### Relacionamentos
- [x] 1:N entre moradores e items
- [x] 1:N entre items e olxique_images
- [x] N:M entre moradores e items (via favorites)

### Índices
- [x] Índices para busca por dono
- [x] Índices para busca por categoria
- [x] Índices para ordenação
- [x] Índices para full-text search
- [x] Índices para relacionamentos

### Constraints
- [x] Foreign keys com CASCADE DELETE
- [x] Unique constraints (email, favorites)
- [x] Check constraints (preço, tamanhos)
- [x] NOT NULL constraints

### Melhorias Futuras
- [ ] Sistema de categorias dinâmico
- [ ] Sistema de avaliações
- [ ] Sistema de mensagens
- [ ] Sistema de denúncias
- [ ] Sistema de tags

---

## 📝 Conclusão

A estrutura atual do banco de dados está **bem normalizada** e **otimizada** para o escopo atual do sistema. As melhorias sugeridas podem ser implementadas conforme a necessidade e crescimento do sistema.

**Próximos passos:**
1. Implementar sistema de categorias dinâmico
2. Adicionar sistema de avaliações
3. Implementar chat interno
4. Adicionar sistema de denúncias
5. Criar dashboard de analytics

---

**Última atualização:** Janeiro 2025  
**Versão do banco:** 1.0.0
