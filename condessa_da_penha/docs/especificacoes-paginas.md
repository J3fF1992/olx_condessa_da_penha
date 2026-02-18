# Especificações Técnicas - Todas as Páginas

## 📋 Visão Geral

Este documento contém as especificações detalhadas para implementação de todas as páginas do ecossistema Condessa da Penha. Cada módulo é inspirado em serviços populares, adaptados para o contexto de condomínio.

---

## 🍔 1. WeFood (Sistema de Delivery - estilo iFood)

### 1.1. Página Principal (`/WeFood`)

**Componentes Necessários:**
- `WeFoodHeader` - Header com logo, busca e carrinho
- `CategoryFilter` - Filtro horizontal de categorias (Hambúrguer, Pizza, Japonês, etc.)
- `RestaurantCard` - Card do restaurante
- `RestaurantGrid` - Grid responsivo de restaurantes

**Layout:**
```
[Header com Busca e Carrinho]
[Categorias: 🍔 Hambúrguer | 🍕 Pizza | 🍣 Japonês | 🌮 Mexicano | 🍰 Doces]
[Grid de Cards de Restaurantes]
```

**Dados por Card:**
- Foto do restaurante
- Nome
- Avaliação (⭐ 4.8)
- Tempo de entrega (30-40 min)
- Taxa de entrega (R$ 5,00 ou Grátis)
- Categorias/Tags
- Status (Aberto/Fechado)

**API Endpoint:**
```javascript
GET /wefood/restaurants
GET /wefood/categories
```

---

### 1.2. Página do Restaurante (`/WeFood/restaurant/:id`)

**Componentes:**
- `RestaurantHeader` - Info do restaurante
- `MenuSection` - Seções do menu (Entradas, Pratos Principais, Bebidas)
- `ProductCard` - Card de produto/prato
- `CartSidebar` - Carrinho lateral fixo

**Layout:**
```
[Banner do Restaurante]
[Nome | Avaliação | Tempo | Taxa]
[Buscar no cardápio]
[Seções do Menu]
  → Entradas
    - Produto 1 (foto, nome, descrição, preço)
    - Produto 2
  → Pratos Principais
  → Bebidas
[Carrinho Lateral Fixo]
```

**Funcionalidades:**
- Adicionar/remover itens do carrinho
- Observações para produtos
- Calcular total + taxa de entrega
- Botão "Finalizar Pedido"

**API Endpoints:**
```javascript
GET /wefood/restaurants/:id
GET /wefood/restaurants/:id/menu
POST /wefood/orders
```

---

### 1.3. Página de Acompanhamento (`/WeFood/orders/:id`)

**Componentes:**
- `OrderTimeline` - Timeline do pedido
- `OrderDetails` - Detalhes do pedido
- `DeliveryMap` - Mapa (opcional)

**Status do Pedido:**
1. ✅ Pedido Confirmado (14:30)
2. 👨‍🍳 Preparando (14:35)
3. 🚴 Saiu para Entrega (14:50)
4. 🏠 Entregue (15:10)

**API Endpoint:**
```javascript
GET /wefood/orders/:id
WS /wefood/orders/:id/status (WebSocket para tempo real)
```

---

## 🐦 2. Xuittwer (Rede Social - estilo Twitter/X)

### 2.1. Feed Principal (`/Xuittwer`)

**Componentes:**
- `PostComposer` - Caixa para criar post
- `Post` - Card de post
- `Sidebar` - Sidebar com trending e sugestões
- `InfiniteScroll` - Scroll infinito

**Layout:**
```
[Header Xuittwer]
[Caixa: "O que está acontecendo no condomínio?"]
[Feed de Posts]
  Post 1: João Silva @joao_101
    "A piscina está incrível hoje! 🏊‍♂️"
    [❤️ 12  💬 3  🔁 2]
  Post 2: Maria Santos @maria_202
    ...
[Sidebar]
  → Trending no Condomínio
    #ChurrascoBloco3
    #ManutencaoElevador
  → Moradores Sugeridos
```

**Funcionalidades:**
- Criar post (máx 280 caracteres)
- Curtir, comentar, compartilhar
- Menções (@usuario)
- Hashtags (#assunto)
- Upload de foto (opcional)

**API Endpoints:**
```javascript
GET /xuittwer/feed
POST /xuittwer/posts
POST /xuittwer/posts/:id/like
POST /xuittwer/posts/:id/comment
GET /xuittwer/trending
```

---

### 2.2. Perfil do Usuário (`/Xuittwer/profile/:username`)

**Componentes:**
- `ProfileHeader` - Banner, avatar, info
- `ProfileStats` - Posts, Seguidores, Seguindo
- `ProfileTabs` - Tabs (Posts, Respostas, Mídia)
- `PostList` - Lista de posts do usuário

**Layout:**
```
[Banner]
[Avatar] João Silva
         @joao_101
         Bloco A - Apto 101
         [📍 Morador desde 2020]
         [Seguir]

[120 Posts | 45 Seguidores | 67 Seguindo]

[Tabs: Posts | Respostas | Mídia | Curtidas]
[Lista de Posts]
```

**API Endpoints:**
```javascript
GET /xuittwer/users/:username
GET /xuittwer/users/:username/posts
POST /xuittwer/users/:username/follow
```

---

### 2.3. Notificações (`/Xuittwer/notifications`)

**Tipos de Notificação:**
- ❤️ Maria curtiu seu post
- 💬 João comentou em seu post
- 🔁 Ana compartilhou seu post
- 👤 Pedro começou a te seguir
- 📢 Você foi mencionado por @admin

**API Endpoint:**
```javascript
GET /xuittwer/notifications
PUT /xuittwer/notifications/:id/read
```

---

## 📢 3. ReclameAli (Ouvidoria - estilo Reclame Aqui)

### 3.1. Página Principal (`/ReclameAli`)

**Componentes:**
- `ComplaintCard` - Card de reclamação
- `FilterSidebar` - Filtros laterais
- `SearchBar` - Busca

**Layout:**
```
[Header]
[Buscar reclamações] [+ Nova Reclamação]

[Filtros Laterais]        [Lista de Reclamações]
Status:                   ━━━━━━━━━━━━━━━━━━━━
☐ Aberta                  Card 1:
☑ Em Análise              🔴 URGENTE
☐ Resolvida               "Vazamento no 3º andar"
☐ Arquivada               Categoria: Manutenção
                          Status: Em Análise
Categoria:                Criado: 20/10/2024
☐ Manutenção              👁️ 45 visualizações
☐ Limpeza                 ━━━━━━━━━━━━━━━━━━━━
☐ Segurança              Card 2:
☐ Barulho                ...
☐ Outros
```

**Dados por Card:**
- Título da reclamação
- Categoria
- Status (badge colorido)
- Urgência (⚪ Normal | 🟡 Média | 🔴 Urgente)
- Data de criação
- Número de visualizações
- Preview da descrição

**API Endpoints:**
```javascript
GET /reclameali/complaints
GET /reclameali/complaints?status=em_analise&category=manutencao
GET /reclameali/categories
```

---

### 3.2. Nova Reclamação (`/ReclameAli/nova`)

**Formulário:**
```
[Título da Reclamação]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Categoria ▼]
  → Manutenção
  → Limpeza
  → Segurança
  → Barulho
  → Estrutura
  → Outros

[Urgência ▼]
  ⚪ Normal
  🟡 Média
  🔴 Urgente

[Descrição Detalhada]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
(mínimo 50 caracteres)

[Upload de Fotos] 📸
(até 5 fotos)

[Enviar Reclamação]
```

**Validações:**
- Título: 10-100 caracteres
- Descrição: mínimo 50 caracteres
- Categoria: obrigatório
- Fotos: máx 5, formato jpg/png

**API Endpoint:**
```javascript
POST /reclameali/complaints
```

---

### 3.3. Detalhes da Reclamação (`/ReclameAli/complaint/:id`)

**Componentes:**
- `ComplaintHeader` - Título, status, urgência
- `ComplaintTimeline` - Timeline de atualizações
- `ComplaintPhotos` - Galeria de fotos
- `ComplaintComments` - Comentários/respostas
- `ComplaintEvaluation` - Avaliação da resolução

**Layout:**
```
[Header com Status Badge]
🔴 URGENTE | Status: Em Análise

"Vazamento no 3º andar do Bloco B"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Categoria: Manutenção
Criado por: João Silva (Bloco B - Apto 301)
Data: 20/10/2024 às 14:30
Visualizações: 45

[Galeria de Fotos]
[📷 Foto 1] [📷 Foto 2]

[Descrição Completa]
"Há um vazamento constante no teto do corredor..."

[Timeline de Atualizações]
✅ 20/10 14:30 - Reclamação criada
📋 20/10 15:00 - Em análise pela administração
💬 20/10 16:30 - Resposta do Síndico:
    "Já entramos em contato com o encanador..."
🔧 21/10 09:00 - Manutenção agendada para 22/10
✅ 22/10 14:00 - Problema resolvido

[Sistema de Avaliação]
A solução foi satisfatória?
[😊 Sim] [😐 Mais ou Menos] [😞 Não]
```

**API Endpoints:**
```javascript
GET /reclameali/complaints/:id
POST /reclameali/complaints/:id/comments
PUT /reclameali/complaints/:id/status
POST /reclameali/complaints/:id/evaluate
```

---

## 🏪 4. OLXique (Marketplace - estilo OLX)

### 4.1. Página Principal (`/OLXique`)

**Já parcialmente implementada, melhorias:**

**Componentes Adicionais:**
- `QuickFilters` - Filtros rápidos (Novo, Usado, Preço)
- `FeaturedAds` - Anúncios em destaque
- `SearchBar` - Busca avançada

**Layout Melhorado:**
```
[Header OLXique] [Buscar produtos] [+ Anunciar Grátis]

[Categorias]                [Produtos]
📱 Eletrônicos              ━━━━━━━━━━━━━━━━
🪑 Móveis                   [Card Produto]
👕 Roupas                   📷 Foto
📚 Livros                   iPhone 12
⚽ Esportes                  R$ 2.500
🏡 Casa e Jardim            Bloco A - Apto 101
🎮 Games                    Seminovo
🎸 Instrumentos             [♡]
📦 Outros                   ━━━━━━━━━━━━━━━━

[Ordenar: Mais Recentes ▼]
[Filtros]
💰 Preço
  Min: R$ ___
  Max: R$ ___
🏷️ Condição
  ☐ Novo
  ☑ Seminovo
  ☐ Usado
```

**API Endpoints:**
```javascript
GET /olxique/items
GET /olxique/items?category=eletronicos&condition=seminovo
GET /olxique/categories
```

---

### 4.2. Criar Anúncio (`/OLXique/novo`)

**Formulário Completo:**
```
[Criar Novo Anúncio]

[Upload de Fotos]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Arraste fotos ou clique para selecionar
(mínimo 1, máximo 8 fotos)

[+] [Foto 1] [Foto 2] [Foto 3]

[Título do Anúncio]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Ex: "iPhone 12 64GB Preto"

[Descrição]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Descreva seu produto...

[Categoria ▼]
  → Eletrônicos
  → Móveis
  → Roupas
  ...

[Condição ▼]
  → Novo
  → Seminovo
  → Usado

[Preço]
R$ _______

[Forma de Contato]
☑ WhatsApp: (11) 99999-9999
☑ Chat interno
☐ Email

[Publicar Anúncio]
```

**API Endpoint:**
```javascript
POST /olxique/items (multipart/form-data)
```

---

### 4.3. Detalhes do Produto (`/OLXique/produto/:id`)

**Layout:**
```
[Galeria de Imagens]
[Foto Principal]
[Miniaturas: 🖼️ 🖼️ 🖼️]

[Informações]
iPhone 12 64GB Preto
R$ 2.500

⭐⭐⭐⭐⭐ Seminovo
Categoria: Eletrônicos
Publicado: 2 dias atrás

[Descrição]
"iPhone 12 em excelente estado de conservação.
Bateria 95%. Sem riscos. Acompanha caixa e carregador."

[Vendedor]
👤 João Silva
📍 Bloco A - Apto 101
⭐ 4.8 (15 avaliações)
📱 Membro desde 2022

[Botões]
[💬 Chat com Vendedor]
[📱 WhatsApp]
[♡ Favoritar]
[🚩 Denunciar]
```

**API Endpoints:**
```javascript
GET /olxique/items/:id
POST /olxique/items/:id/favorite
POST /olxique/chat/start
```

---

### 4.4. Meus Anúncios (`/OLXique/meus-anuncios`)

**Layout:**
```
[Meus Anúncios] [+ Novo Anúncio]

[Tabs: Ativos | Pausados | Vendidos]

[Lista de Anúncios]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Card:
[📷] iPhone 12
     R$ 2.500
     Publicado: 2 dias atrás
     👁️ 45 visualizações
     💬 3 mensagens
     
     [✏️ Editar] [⏸️ Pausar] [🗑️ Excluir]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**API Endpoints:**
```javascript
GET /olxique/my-items
PUT /olxique/items/:id
DELETE /olxique/items/:id
PUT /olxique/items/:id/pause
```

---

## 📰 5. Informe (Portal de Comunicados)

### 5.1. Página Principal (`/Informe`)

**Componentes:**
- `FeaturedPost` - Comunicado em destaque
- `PostCard` - Card de comunicado
- `CategoryFilter` - Filtro de categorias
- `SearchBar` - Busca

**Layout:**
```
[Header Informe]
[Buscar comunicados...]

[Categorias]
[Todos] [Avisos] [Assembleias] [Manutenção] [Eventos] [Documentos]

[Comunicado em Destaque]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📢 IMPORTANTE
"Assembleia Extraordinária - 30/10/2024"
[Leia mais]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[Lista de Comunicados]
Card 1:
📅 28/10/2024 | Manutenção
"Limpeza de Caixa D'água - Bloco C"
Por: Síndico
[Leia mais]

Card 2:
📅 25/10/2024 | Evento
"Festa Junina do Condomínio"
Por: Administração
[Leia mais]
```

**Categorias:**
- 📢 Avisos Gerais
- 📋 Assembleias
- 🔧 Manutenção
- 🎉 Eventos
- 📄 Documentos
- ⚠️ Emergências

**API Endpoints:**
```javascript
GET /informe/posts
GET /informe/posts?category=avisos
GET /informe/categories
GET /informe/featured
```

---

### 5.2. Detalhes do Comunicado (`/Informe/post/:id`)

**Layout:**
```
[Voltar]

[Categoria Badge: Manutenção]
"Limpeza de Caixa D'água - Bloco C"

Publicado em: 28/10/2024 às 10:30
Por: Síndico João Silva
👁️ 156 visualizações

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[Conteúdo Completo]
"Informamos que no dia 30/10/2024 será realizada
a limpeza da caixa d'água do Bloco C.

Horário: 8h às 17h
Impacto: Sem água durante o período

Solicitamos que os moradores se programem."

[Anexos]
📄 cronograma_manutencao.pdf (245 KB)
📄 orientacoes.pdf (120 KB)

[Botões]
[📥 Baixar PDFs] [🔗 Compartilhar] [📧 Notificar Admin]
```

**API Endpoint:**
```javascript
GET /informe/posts/:id
GET /informe/posts/:id/attachments
```

---

### 5.3. Criar Comunicado (`/Informe/novo`) ⚡ Apenas Admin/Síndico

**Formulário:**
```
[Novo Comunicado]

[Título]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[Categoria ▼]
  → Avisos Gerais
  → Assembleia
  → Manutenção
  → Evento
  → Documento
  → Emergência

[Prioridade ▼]
  → Normal
  → Importante
  → Urgente

[Conteúdo]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Editor de texto rico (negrito, itálico, listas)

[Upload de Anexos]
📎 Anexar PDFs, imagens (máx 10 MB)

[Opções]
☑ Destacar na página principal
☑ Enviar notificação por email
☐ Fixar no topo

[Publicar Comunicado]
```

**API Endpoint:**
```javascript
POST /informe/posts
```

---

## 🌐 6. Componentes Globais

### 6.1. Header Unificado (`AppHeader.jsx`)

**Elementos:**
```
[Logo Condessa] [WeFood] [Xuittwer] [ReclameAli] [OLXique] [Informe] [🔔] [👤 Avatar ▼]

Menu do Avatar:
  → Meu Perfil
  → Configurações
  → Meus Anúncios (OLXique)
  → Minhas Reclamações (ReclameAli)
  → Meus Pedidos (WeFood)
  → Sair
```

---

### 6.2. HomePage Melhorada (`HomePage.jsx`)

**Layout:**
```
[Vídeo de Fundo com Overlay]

[Hero Section]
"Bem-vindo à Condessa Da Penha"
"Sua plataforma completa para viver melhor"
[Explorar Serviços ↓]

[Grid de Serviços]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Card WeFood]        [Card Xuittwer]
🍔 WeFood           🐦 Xuittwer
Peça delivery       Conecte-se
[Acessar →]         [Acessar →]

[Card ReclameAli]    [Card OLXique]
📢 ReclameAli       🛒 OLXique
Reclame aqui        Compre e venda
[Acessar →]         [Acessar →]

[Card Informe]
📰 Informe
Comunicados oficiais
[Acessar →]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[Estatísticas]
500+ Moradores | 120+ Anúncios Ativos | 98% Satisfação
```

---

## 🎨 Padrões de Design

### Cores Principais
```css
--primary: #8B4513 (marrom - tema condomínio)
--secondary: #D4AF37 (dourado)
--success: #10B981
--warning: #F59E0B
--danger: #EF4444
--info: #3B82F6
```

### Tipografia
- **Títulos**: Inter, Poppins
- **Corpo**: Inter, Roboto
- **Tamanhos**: 12px, 14px, 16px, 20px, 24px, 32px

### Espaçamentos
- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px

---

## 🔒 Regras de Permissão

### Morador (padrão)
- ✅ Pode acessar todos os módulos
- ✅ Pode criar posts, anúncios, reclamações
- ❌ Não pode criar comunicados no Informe
- ❌ Não pode responder oficialmente no ReclameAli

### Síndico
- ✅ Todas as permissões de Morador
- ✅ Pode criar comunicados
- ✅ Pode responder reclamações oficialmente
- ✅ Pode ver relatórios e estatísticas

### Admin
- ✅ Todas as permissões
- ✅ Pode gerenciar usuários
- ✅ Pode excluir qualquer conteúdo
- ✅ Pode configurar sistema

---

## 📱 Responsividade

### Breakpoints
```css
mobile: 0-640px
tablet: 641px-1024px
desktop: 1025px+
```

### Adaptações Mobile
- Menu hamburger
- Cards em coluna única
- Sidebar abaixo do conteúdo
- Botões full-width
- Font-size reduzido

---

## ⚡ Performance

### Otimizações Necessárias
- Lazy loading de imagens
- Infinite scroll com paginação
- Debounce em buscas
- Cache de dados (React Query)
- Code splitting por rota
- Skeleton screens

---

## 🧪 Testes Recomendados

### Por Módulo
- [ ] Autenticação funciona
- [ ] CRUD completo funciona
- [ ] Upload de imagens funciona
- [ ] Filtros e busca funcionam
- [ ] Responsividade mobile ok
- [ ] Loading states exibidos
- [ ] Erros tratados

---

## 📊 Métricas de Sucesso

- Todas as 5 páginas principais funcionais
- Sistema de autenticação integrado
- Upload de imagens funcionando
- Interface responsiva
- Tempo de carregamento < 3s
- Sem erros no console

---

## 🚀 Ordem de Implementação Sugerida

1. **Fase 1**: Completar OLXique (já iniciado)
2. **Fase 2**: WeFood (delivery)
3. **Fase 3**: Xuittwer (rede social)
4. **Fase 4**: ReclameAli (reclamações)
5. **Fase 5**: Informe (comunicados)
6. **Fase 6**: Integração e polish

---

**Última atualização:** 24/10/2025
**Coordenador:** AI Assistant
**Status:** 📝 Especificação completa - Pronto para desenvolvimento

