# 📊 ANÁLISE GERENCIAL E PLANO DE ATIVIDADES
**Gerente de Desenvolvimento: Análise Executiva e Roadmap 2026**

**Data**: 18 de fevereiro de 2026  
**Status**: Em análise e planejamento  
**Versão**: 1.0

---

## 🎯 SUMÁRIO EXECUTIVO

### Status Geral do Projeto
- ✅ **Google OAuth**: 100% implementado e funcional
- ✅ **OLXique Core**: 100% funcional (CRUD básico)
- ⚠️ **Área do Usuário Logado**: 30% (mockado, sem integração real)
- ⚠️ **OLXique Features Avançadas**: 0% (não iniciado)
- ⚠️ **Testes**: 0% (crítico)

### Saúde do Projeto
| Aspecto | Status | Observação |
|--------|--------|-----------|
| **Autenticação** | ✅ Excelente | Google OAuth + Email integrado |
| **Core OLXique** | ✅ Excelente | CRUD funcional, validações ok |
| **Integração API** | ⚠️ Parcial | Muitos mocks ainda presentes |
| **Performance** | ⚠️ Média | Sem cache, sem otimizações |
| **Testes** | 🔴 Crítico | Ausentes (sem testes unitários/integração) |
| **Segurança** | ✅ Boa | Rate limiting, JWT validos |
| **UX/UI** | ✅ Boa | Responsivo, cores ok |

---

## 📈 ANÁLISE DETALHADA

### 🔍 O QUE FOI FEITO (Sprint Anterior)

#### Backend - Google OAuth
- ✅ Modelo User atualizado (google_id, auth_provider, hashed_password nullable)
- ✅ Endpoint `/auth/google/verify` funcional
- ✅ Validação de token Google via API Google
- ✅ Criação/login automático de usuários Google
- ✅ Rate limiting em endpoints de autenticação
- ✅ Serviço centralizado `verify_google_token()`

#### Frontend - Google OAuth
- ✅ GoogleOAuthProvider configurado
- ✅ SignupForm.jsx com validações Zod
- ✅ GoogleSignupButton.jsx integrado
- ✅ googleAuthService.js centralizado
- ✅ URLs standardizadas
- ✅ Tratamento de erros implementado

#### OLXique Core
- ✅ 9 endpoints funcionais (CRUD completo)
- ✅ Upload múltiplas imagens (1-8)
- ✅ Sistema de favoritos
- ✅ Filtros: categoria, condição, preço, busca
- ✅ Ordenação: recentes, preço asc/desc
- ✅ Contador de visualizações
- ✅ Pausar/ativar anúncios

---

### 🚨 PROBLEMAS IDENTIFICADOS

#### Backend
1. **UserDashboard Stats** — Dados estão mockados (GET /users/me/stats)
2. **Atividade Recente** — Sem endpoint para histórico de ações
3. **Categorias Dinâmicas** — Sem endpoint GET /olxique/categories
4. **Busca Avançada** — Sem full-text search
5. **Falta de Endpoints Secundários** — Analytics, denúncias, reviews
6. **Testes Ausentes** — Nenhum teste unitário ou integração
7. **Documentação de Erro** — Respostas de erro inconsistentes

#### Frontend
1. **UserDashboard** — Stats mockados, não busca dados reais
2. **MyAds** — Apenas redireciona, não mostra dados inline
3. **Favorites** — Sem validação de integração completa
4. **UserSettings** — Possivelmente incompleto
5. **Sem Cache** — Cada requisição volta ao servidor
6. **Performance** — Sem skeleton loading, sem infinite scroll
7. **Testes** — Nenhum teste unitário ou E2E
8. **TypeScript** — Código sem tipagem forte em alguns lugares

---

## 📋 PLANO DE ATIVIDADES (ROADMAP)

### FASE 1: ÁREA DO USUÁRIO LOGADO (Prioridade: 🔴 CRÍTICA)
**Duração estimada**: 15 dias  
**Impacto**: Alta (melhoria imediata na UX)

#### Backend (Dev Back - 5 dias)

**B1.1** — Endpoint GET `/api/users/me/stats`
- [ ] Agregação de dados (total_ads, active_ads, paused_ads, total_views, total_favorites)
- [ ] Query otimizada com JOINs
- [ ] Cache de 5 minutos
- [ ] Testes: 3 casos de teste

**B1.2** — Endpoint GET `/api/users/me/activity`
- [ ] Últimos 10 anúncios criados
- [ ] Últimos 10 eventos de favorito
- [ ] Últimas 10 visualizações recebidas
- [ ] Paginação (cursor-based)
- [ ] Testes: 3 casos de teste

**B1.3** — Endpoint GET `/api/users/me` melhorado
- [ ] Incluir auth_provider (Google/Email)
- [ ] Incluir foto_url se existir
- [ ] Incluir bio/descrição
- [ ] Testes: 2 casos de teste

**B1.4** — Endpoint POST `/api/users/me/update-profile`
- [ ] Atualizar nome, bio, foto
- [ ] Validações apropriadas
- [ ] Histórico de alterações (opcional)
- [ ] Testes: 3 casos de teste

**B1.5** — Endpoint POST `/api/users/me/change-password` (apenas email)
- [ ] Validar senha atual
- [ ] Validar nova senha (força)
- [ ] Hash nova senha com bcrypt
- [ ] Testes: 3 casos de teste

---

#### Frontend (Dev Front - 10 dias)

**F1.1** — Atualizar UserDashboard.jsx
- [ ] Remover dados mockados
- [ ] Integrar com GET /api/users/me/stats
- [ ] Loading state com skeleton
- [ ] Tratamento de erros com fallback
- [ ] Refrescar dados ao voltar à página
- [ ] Testes: 2 componentes visuais

**F1.2** — Refatorar MyAds.jsx
- [ ] Não redirecionar para nova página
- [ ] Buscar anúncios do usuário (inline)
- [ ] Filtros: todos, ativos, pausados, vendidos
- [ ] Ações: editar, pausar, deletar (com confirmação)
- [ ] Paginação ou infinite scroll
- [ ] Testes: 3 casos de uso

**F1.3** — Integrar Favorites.jsx
- [ ] Buscar favoritos da API (GET /olxique/items/favorites)
- [ ] Mostrar cards de produtos
- [ ] Remover favorito inline
- [ ] Contar total de favoritos
- [ ] Testes: 2 casos de uso

**F1.4** — Criar/Atualizar UserSettings.jsx
- [ ] Formulário de edição de perfil (nome, bio, foto)
- [ ] Upload de foto com preview
- [ ] Alterar senha (apenas se auth_provider == "email")
- [ ] Mostrar método de autenticação vinculado
- [ ] Configurações de notificações (placeholder)
- [ ] Testes: 4 casos de uso

**F1.5** — Integração com React Query
- [ ] Instalar React Query (ou SWR)
- [ ] Setup de hooks de dados
- [ ] Cache automático
- [ ] Refetch automático ao focar aba

---

### FASE 2: OLXIQUE - MELHORIAS ESTRUTURAIS (Prioridade: 🟠 ALTA)
**Duração estimada**: 12 dias  
**Impacto**: Alta (funcionalidades solicitadas por usuários)

#### Backend (Dev Back - 6 dias)

**B2.1** — Sistema de Busca Avançada
- [ ] Full-text search no PostgreSQL
- [ ] Endpoint GET /olxique/search
- [ ] Parâmetros: q (termo), category_id, condition, price_min, price_max
- [ ] Ranking por relevância + recência
- [ ] Paginação (10 itens por página)
- [ ] Testes: 4 casos de teste

**B2.2** — Sistema de Categorias Dinâmicas
- [ ] Tabela categories refatorada (id, name, slug, icon, description)
- [ ] Endpoint GET /olxique/categories
- [ ] Retornar: id, name, slug, icon, count (quantos anúncios)
- [ ] Cache de categorias (invalidar ao criar/deletar item)
- [ ] Seed inicial com 15 categorias
- [ ] Testes: 2 casos de teste

**B2.3** — Sistema de Denúncias (Reports)
- [ ] Tabela olxique_reports (id, item_id, user_id, reason, description, created_at)
- [ ] Endpoint POST /olxique/items/{id}/report
- [ ] Motivos: spam, conteúdo inapropriado, preço incorreto, outro
- [ ] Rate limiting: 1 denúncia por usuário por item
- [ ] Testes: 3 casos de teste

**B2.4** — Analytics para Vendedores
- [ ] Tabela item_analytics (item_id, date, views, clicks, favorites, contacts)
- [ ] Endpoint GET /olxique/items/{id}/analytics
- [ ] Retornar: visualizações por dia (últimos 30 dias), CTR, top referrers
- [ ] Gráfico de tendência
- [ ] Testes: 2 casos de teste

**B2.5** — Notificações Base (Backend)
- [ ] Tabela olxique_notifications
- [ ] Tipos: nova_mensagem, nova_oferta, item_favoritado, item_pausado
- [ ] Endpoint GET /olxique/notifications
- [ ] Endpoint PUT /olxique/notifications/{id}/read
- [ ] Soft delete de notificações lidas
- [ ] Testes: 3 casos de teste

---

#### Frontend (Dev Front - 6 dias)

**F2.1** — Busca Avançada Completa
- [ ] Componente AdvancedSearch.jsx
- [ ] Filtros múltiplos simultâneos (visual amigável)
- [ ] Salvar buscas (localStorage ou API)
- [ ] Histórico de buscas
- [ ] Sugestões em tempo real (em campo de busca)
- [ ] Testes: 3 casos de uso

**F2.2** — Melhorias de Sidebar (Categorias)
- [ ] Buscar categorias da API
- [ ] Mostrar contagem de anúncios por categoria
- [ ] Filtro ativo destacado
- [ ] Ícones carregando dinamicamente
- [ ] Testes: 1 componente

**F2.3** — Dashboard de Vendas (SalesDashboard.jsx)
- [ ] Página dedicada para vendedores
- [ ] Gráficos de visualizações (últimos 30 dias)
- [ ] Métricas: CTR, taxa de conversão
- [ ] Anúncios mais visualizados
- [ ] Performance por categoria
- [ ] Testes: 2 componentes

**F2.4** — Notificações (Frontend)
- [ ] Badge no header (número de notificações não lidas)
- [ ] Dropdown com últimas 5 notificações
- [ ] Marcar como lida (click ou hover)
- [ ] Link para recurso da notificação
- [ ] Polling a cada 30 segundos (ou WebSocket)
- [ ] Testes: 2 componentes

**F2.5** — Melhorias de Performance
- [ ] Implementar React Query para cache inteligente
- [ ] Skeleton loading em cards de produtos
- [ ] Infinite scroll (lazy loading)
- [ ] Otimizar re-renders
- [ ] Testes: 2 componentes

---

### FASE 3: OLXIQUE - FEATURES AVANÇADAS (Prioridade: 🟡 MÉDIA)
**Duração estimada**: 18 dias  
**Impacto**: Média (diferencial competitivo)

#### Backend (Dev Back - 8 dias)

**B3.1** — Sistema de Mensagens/Chat
- [ ] Tabela olxique_messages (id, item_id, from_user_id, to_user_id, message, created_at, read_at)
- [ ] Tabelas de conversas (olxique_conversations)
- [ ] Endpoint POST /olxique/items/{id}/contact (enviar mensagem inicial)
- [ ] Endpoint GET /olxique/conversations (listar conversas)
- [ ] Endpoint GET /olxique/conversations/{id}/messages
- [ ] Endpoint PUT /olxique/messages/{id}/read
- [ ] WebSocket preparado (opcional para primeira fase)
- [ ] Testes: 4 casos de teste

**B3.2** — Sistema de Avaliações (Reviews)
- [ ] Tabela olxique_reviews (id, item_id, reviewer_id, seller_id, rating, comment, created_at)
- [ ] Endpoint POST /olxique/items/{id}/review
- [ ] Validar: apenas usuário que favoritou/visualizou pode avaliar
- [ ] Endpoint GET /olxique/users/{id}/reviews (performance do vendedor)
- [ ] Cálculo de média de ratings
- [ ] Testes: 4 casos de teste

**B3.3** — Sistema de Ofertas (Offers)
- [ ] Tabela olxique_offers (id, item_id, from_user_id, offered_price, status, created_at)
- [ ] Endpoint POST /olxique/items/{id}/offer
- [ ] Endpoint GET /olxique/items/{id}/offers
- [ ] Endpoint PUT /olxique/offers/{id}/accept
- [ ] Endpoint PUT /olxique/offers/{id}/reject
- [ ] Notificar vendedor de nova oferta
- [ ] Testes: 4 casos de teste

**B3.4** — Exportação de Dados
- [ ] Endpoint GET /olxique/items/my/export?format=csv
- [ ] Campos: título, descrição, categoria, preço, status, visualizações, criado_em, link
- [ ] Gerar CSV dinâmico
- [ ] Opcionalmente: Excel (.xlsx)
- [ ] Testes: 2 casos de teste

**B3.5** — WebSocket para Notificações (Opcional Fase 1)
- [ ] Implementar FastAPI WebSocket
- [ ] Conexão persistente por usuário
- [ ] Broadcast de notificações
- [ ] Reconexão automática
- [ ] Testes: 2 integração casos

---

#### Frontend (Dev Front - 10 dias)

**F3.1** — Sistema de Chat Integrado
- [ ] Componente Chat.jsx
- [ ] Lista de conversas (sidebar)
- [ ] Janela de chat (com scroll)
- [ ] Input de mensagem com validação
- [ ] Timestamps formatados
- [ ] Avatar do usuário
- [ ] Indicador de mensagens não lidas
- [ ] Testes: 3 componentes

**F3.2** — Sistema de Avaliações (Reviews)
- [ ] Mostrar rating médio do vendedor na página do anúncio
- [ ] Formulário de avaliação (após visualizar item)
- [ ] Rating com stars + comentário
- [ ] Badge de "Vendedor confiável" se rating > 4.5
- [ ] Página de perfil do vendedor com reviews
- [ ] Testes: 3 componentes

**F3.3** — Sistema de Ofertas
- [ ] Botão "Fazer Oferta" no detalhe do anúncio
- [ ] Modal com campo de preço
- [ ] Histórico de ofertas (apenas vendedor vê)
- [ ] Aceitar/rejeitar oferta (vendedor)
- [ ] Notificação sobre resposta da oferta
- [ ] Testes: 3 componentes

**F3.4** — Compartilhamento de Anúncios
- [ ] Botões: WhatsApp, Facebook, Link Direto
- [ ] QR Code do anúncio
- [ ] Copiar link para clipboard
- [ ] Preview em redes sociais (Open Graph)
- [ ] Testes: 2 componentes

**F3.5** — Recomendações e Histórico
- [ ] Seção "Você pode gostar" (baseado em favoritos)
- [ ] "Outros produtos do vendedor"
- [ ] Histórico de visualizações (apenas para usuário logado)
- [ ] Slider/carousel de recomendações
- [ ] Testes: 2 componentes

---

### FASE 4: TESTES E QUALIDADE (Prioridade: 🔴 CRÍTICA)
**Duração estimada**: 20 dias  
**Impacto**: Crítica (garantir confiabilidade)

#### Backend (Dev Back - 10 dias)

**B4.1** — Testes Unitários (pytest)
- [ ] Setup de fixtures (user_factory, item_factory, etc)
- [ ] Testes de autenticação (login, register, google oauth)
- [ ] Testes de validação (Pydantic schemas)
- [ ] Testes de CRUD (create, read, update, delete items)
- [ ] Testes de favoritos
- [ ] Testes de busca/filtros
- [ ] Target: 70% cobertura

**B4.2** — Testes de Integração
- [ ] Setup de banco de testes (PostgreSQL in-memory ou TestContainer)
- [ ] Testes de endpoints (GET, POST, PUT, DELETE)
- [ ] Testes de rate limiting
- [ ] Testes de autenticação JWT
- [ ] Testes de transações (rollback)
- [ ] Target: 50+ testes de integração

**B4.3** — Testes E2E (opcional Fase 1)
- [ ] Setup de environment de testes
- [ ] Fluxo: registro → login → criar anúncio → favoritar
- [ ] Testes de error handling
- [ ] Target: 10+ cenários

---

#### Frontend (Dev Front - 10 dias)

**F4.1** — Testes Unitários (Vitest)
- [ ] Setup de vitest + testing-library
- [ ] Testes de componentes (render, props)
- [ ] Testes de hooks customizados
- [ ] Testes de services (API calls mockadas)
- [ ] Target: 60% cobertura

**F4.2** — Testes de Integração
- [ ] Testes de fluxos (login → cadastro item → favoritar)
- [ ] Testes de validação de formulários
- [ ] Testes de tratamento de erros
- [ ] Mock de API com MSW (Mock Service Worker)
- [ ] Target: 30+ testes

**F4.3** — Testes E2E (Playwright)
- [ ] Setup de Playwright
- [ ] Fluxo: realizar login → criar anúncio → visualizar em home
- [ ] Fluxo: favoritar → visualizar em favoritos
- [ ] Target: 15+ cenários

---

## ⏳ CRONOGRAMA SUGERIDO

```
SEMANA 1-2 (6 dias úteis)
├─ FASE 1: Backend
│  └─ Endpoints de user stats e activity (B1.1, B1.2, B1.3, B1.4, B1.5)
└─ FASE 1: Frontend  
   └─ UserDashboard + MyAds + Favorites + Settings (F1.1-F1.5)

SEMANA 3-4 (7 dias úteis)
├─ FASE 2: Backend
│  └─ Busca, Categorias, Denúncias, Analytics, Notificações (B2.1-B2.5)
└─ FASE 2: Frontend
   └─ Busca Avançada + Dashboard Vendas + Notificações (F2.1-F2.5)

SEMANA 5-6 (8 dias úteis)
├─ FASE 3: Backend
│  └─ Chat + Reviews + Ofertas + Exportação (B3.1-B3.4)
└─ FASE 3: Frontend
   └─ Chat + Reviews + Ofertas + Compartilhamento (F3.1-F3.5)

SEMANA 7-8 (10 dias úteis)
└─ FASE 4: Testes Unitários, Integração, E2E (B4.1-B4.3, F4.1-F4.3)

TOTAL: ~31 dias úteis (6-7 semanas)
```

---

## 🎯 CRITÉRIOS DE ACEITAÇÃO (Definição de "Pronto")

### Backend
- ✅ Endpoint retorna status 200 com dados corretos
- ✅ Validação de entrada implementada
- ✅ Tratamento de erros com mensagens claras
- ✅ Rate limiting (se aplicável)
- ✅ Documentado no Swagger/OpenAPI
- ✅ Testes de sucesso E falha (mínimo 2 casos)
- ✅ Sem warnings de linting (pylint/black)

### Frontend
- ✅ Componente renderiza sem erros
- ✅ Integrado com API real (não mockado)
- ✅ Loading state durante requisição
- ✅ Tratamento de erros com UX humanizada
- ✅ Responsivo (mobile, tablet, desktop)
- ✅ Acessibilidade (ARIA labels onde apropriado)
- ✅ Sem console warnings/errors

---

## 📊 DEPENDÊNCIAS ENTRE TAREFAS

```
A Autenticação (100% ✅) 
│
├── B1 (Stats/Activity) 
│   ├── F1 (UserDashboard)
│   ├── F1 (MyAds)
│   └── F1 (Favorites)
│
├── B2 (Busca/Categorias)
│   ├── F2 (AdvancedSearch)
│   └── F2 (Dashboard Vendas)
│
├── B3 (Chat/Reviews/Ofertas)
│   ├── F3 (Chat)
│   ├── F3 (Reviews)
│   └── F3 (Ofertas)
│
└── B4 + F4 (Testes - pode iniciar em paralelo após B2/F2)
```

---

## 🎯 MÉTRICAS DE SUCESSO

### Fase 1 - Área do Usuário
- [ ] 100% dos endpoints implementados e testados
- [ ] UserDashboard busca dados reais (não mockado)
- [ ] MyAds funciona inline (sem redirect)
- [ ] Cobertura de testes: 60%+

### Fase 2 - OLXique Melhorado
- [ ] Busca avançada com 5+ filtros funcionando
- [ ] Dashboard de vendas com gráficos
- [ ] Notificações em tempo real
- [ ] Performance: LCP < 2.5s

### Fase 3 - Features Avançadas
- [ ] Chat funcional
- [ ] Sistema de avaliações (ratings)
- [ ] Ofertas de preço negociáveis
- [ ] Compartilhamento em redes sociais

### Fase 4 - Qualidade
- [ ] 70%+ cobertura de testes (backend)
- [ ] 60%+ cobertura de testes (frontend)
- [ ] 0 críticos + 0 high severity issues
- [ ] Documentação 100% atualizada

---

## 🚀 PRÓXIMOS PASSOS IMEDIATOS

1. **Hoje**: Validar este plano com o time
2. **Amanhã**: Criação de PRs no GitHub para cada tarefa
3. **Dia 3**: Início imediato de B1.1 + F1.1 (em paralelo)
4. **Daily standups**: 9:30 AM (15 min)
5. **Code reviews**: PRs requerem aprovação antes merge

---

## 📞 RESPONSABILIDADES

### Dev Backend
Responsável por: B1, B2, B3, B4 (testes backend)
- Implementar endpoints conforme especificação
- Escrever testes unitários
- Documentar API
- Code review de PRs

### Dev Frontend  
Responsável por: F1, F2, F3, F4 (testes frontend)
- Implementar componentes conforme spec
- Escrever testes visuais
- Validar integração com API
- Code review de PRs

### Gerente de Desenvolvimento
Responsável por:
- Validar progresso diário
- Resolver blockers
- Comunicação com stakeholders
- Ajustes de prioridades se necessário

---

## ⚠️ RISCOS E MITIGAÇÕES

| Risco | Impacto | Mitigação |
|-------|---------|-----------|
| Testes ausentes causa bugs em produção | Alto | Implementar testes em paralelo (Fase 4) |
| WebSocket complexo | Médio | Começar com polling simples, evoluir depois |
| Performance degradada com volume | Médio | Implementar cache (React Query) desde início |
| Mudança de requisitos | Médio | Validação semanal com PO |
| Débito técnico | Alto | Code reviews rigorosos |

---

## 📚 DOCUMENTAÇÃO NECESSÁRIA

- [ ] API Documentation (Swagger atualizado)
- [ ] Frontend Component Library (Storybook)
- [ ] Database Schema Diagram
- [ ] Guia de Deploy (staging → prod)
- [ ] Runbook de troubleshooting
- [ ] Changelog completo

