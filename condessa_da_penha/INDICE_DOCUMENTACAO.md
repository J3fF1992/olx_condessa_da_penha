# 📚 ÍNDICE DE DOCUMENTAÇÃO - PLANO DE DESENVOLVIMENTO 2026

**Acesso Rápido a Todos os Planos de Atividade**

---

## 🗺️ NAVEGAÇÃO PRINCIPAL

### 📊 Documentos Executivos (Gerente de Desenvolvimento)
1. **[SUMARIO_EXECUTIVO_ROADMAP.md](SUMARIO_EXECUTIVO_ROADMAP.md)** — Visão geral, cronograma, métricas
   - Status atual vs. objetivos
   - Cronograma 8 semanas
   - Risco e mitigações
   - KPIs de sucesso

2. **[ANALISE_GERENCIAL_PLANO_ATIVIDADES.md](ANALISE_GERENCIAL_PLANO_ATIVIDADES.md)** — Análise detalhada
   - O que foi feito (Google OAuth, OLXique)
   - Problemas identificados
   - Plano de 4 fases
   - Dependências entre tarefas

---

### 🔧 Documentos Técnicos (Por Desenvolvedor)

#### Backend
**[PLANO_ATIVIDADES_BACKEND.md](PLANO_ATIVIDADES_BACKEND.md)**
- Fase 1: Stats, Activity, Profile (5 dias)
- Fase 2: Busca, Categorias, Denúncias (6 dias)
- Fase 3: Chat, Reviews, Ofertas (8 dias)
- Fase 4: Testes (10 dias)
- 29 dias totais, ~92 horas de desenvolvimento

| Tarefa | Duração | Esforço | Prioridade |
|--------|---------|---------|-----------|
| B1.1 — GET /api/users/me/stats | 1 dia | 4h | 🔴 Crítica |
| B1.2 — GET /api/users/me/activity | 1 dia | 4h | 🔴 Crítica |
| B1.3 — GET /api/users/me (melhorado) | 1 dia | 3h | 🔴 Crítica |
| B1.4 — POST /api/users/me/update-profile | 1 dia | 4h | 🔴 Crítica |
| B1.5 — POST /api/users/me/change-password | 1 dia | 3h | 🔴 Crítica |
| **[Fase 1 Subtotal]** | **5 dias** | **19h** | |
| | | | |
| B2.1 — Busca Avançada (Full-Text) | 1.5 dias | 8h | 🟠 Alta |
| B2.2 — Categorias Dinâmicas | 1 dia | 5h | 🟠 Alta |
| B2.3 — Sistema de Denúncias | 1 dia | 5h | 🟠 Alta |
| B2.4 — Analytics para Vendedores | 1.5 dias | 8h | 🟠 Alta |
| B2.5 — Notificações (base) | 1 dia | 5h | 🟠 Alta |
| **[Fase 2 Subtotal]** | **6 dias** | **31h** | |
| | | | |
| B3.1 — Chat/Mensagens | 2 dias | 10h | 🟡 Média |
| B3.2 — Avaliações (Reviews) | 1.5 dias | 8h | 🟡 Média |
| B3.3 — Ofertas (Offers) | 1.5 dias | 8h | 🟡 Média |
| B3.4 — Exportação CSV | 1 dia | 5h | 🟡 Média |
| **[Fase 3 Subtotal]** | **6 dias** | **31h** | |
| | | | |
| B4.1 — Testes Unitários | 5 dias | 25h | 🔴 Crítica |
| B4.2 — Testes Integração | 3 dias | 15h | 🔴 Crítica |
| B4.3 — Testes E2E | 2 dias | 10h | 🔴 Crítica |
| **[Fase 4 Subtotal]** | **10 dias** | **50h** | |

#### Frontend
**[PLANO_ATIVIDADES_FRONTEND.md](PLANO_ATIVIDADES_FRONTEND.md)**
- Fase 1: Dashboard, MyAds, Favorites, Settings (10 dias)
- Fase 2: Busca, Dashboard Vendas, Notificações (6 dias)
- Fase 3: Chat, Reviews, Ofertas, Share (10 dias)
- Fase 4: Testes (10 dias)
- 36 dias totais, ~140 horas de desenvolvimento

| Tarefa | Duração | Esforço | Prioridade |
|--------|---------|---------|-----------|
| F1.1 — UserDashboard com dados reais | 2 dias | 10h | 🔴 Crítica |
| F1.2 — MyAds inline (sem redirect) | 2 dias | 10h | 🔴 Crítica |
| F1.3 — Favorites integrado | 1.5 dias | 8h | 🔴 Crítica |
| F1.4 — UserSettings (perfil + senha) | 2 dias | 10h | 🔴 Crítica |
| F1.5 — React Query setup | 1.5 dias | 8h | 🔴 Crítica |
| **[Fase 1 Subtotal]** | **10 dias** | **46h** | |
| | | | |
| F2.1 — AdvancedSearch com filtros | 2 dias | 10h | 🟠 Alta |
| F2.2 — Dashboard de Vendas | 1.5 dias | 8h | 🟠 Alta |
| F2.3 — Notificações (Dropdown) | 1.5 dias | 8h | 🟠 Alta |
| F2.4 — Performance (Skeleton, Scroll) | 1.5 dias | 8h | 🟠 Alta |
| **[Fase 2 Subtotal]** | **6 dias** | **34h** | |
| | | | |
| F3.1 — Chat Component | 2.5 dias | 12h | 🟡 Média |
| F3.2 — Review System | 1.5 dias | 8h | 🟡 Média |
| F3.3 — Offer System | 1.5 dias | 8h | 🟡 Média |
| F3.4 — Share Buttons + QR | 1 dia | 5h | 🟡 Média |
| **[Fase 3 Subtotal]** | **6.5 dias** | **33h** | |
| | | | |
| F4.1 — Testes Unitários | 5 dias | 25h | 🔴 Crítica |
| F4.2 — Testes Integração | 3 dias | 15h | 🔴 Crítica |
| F4.3 — Testes E2E | 2 dias | 10h | 🔴 Crítica |
| **[Fase 4 Subtotal]** | **10 dias** | **50h** | |

---

## 🎯 GUIA POR PERFIL

### 👨‍💼 Para o Gerente de Desenvolvimento
**Leia primeiro:**
1. [SUMARIO_EXECUTIVO_ROADMAP.md](SUMARIO_EXECUTIVO_ROADMAP.md) (visão geral)
2. [ANALISE_GERENCIAL_PLANO_ATIVIDADES.md](ANALISE_GERENCIAL_PLANO_ATIVIDADES.md) (detalhes)

**Depois:**
- Compartilhe PLANO_ATIVIDADES_BACKEND com Dev Back
- Compartilhe PLANO_ATIVIDADES_FRONTEND com Dev Front

**Sua Checklist:**
- [ ] Validar plano com team
- [ ] Criar issues no GitHub/Jira
- [ ] Setup de branches (staging, dev)
- [ ] Configurar CI/CD
- [ ] Agendar daily standups (9:30 AM)
- [ ] Agendar sprint review (sextas)

---

### 👨‍💻 Para o Desenvolvedor Backend
**Leia agora:**
1. [PLANO_ATIVIDADES_BACKEND.md](PLANO_ATIVIDADES_BACKEND.md) — Seu roadmap detalhado
2. [ANALISE_GERENCIAL_PLANO_ATIVIDADES.md](ANALISE_GERENCIAL_PLANO_ATIVIDADES.md) (contexto geral)

**Foco Imediato (Semana 1):**
- B1.1: GET /api/users/me/stats (4h)
- B1.2: GET /api/users/me/activity (4h)
- B1.3: GET /api/users/me (3h)
- Total: 11 horas

**Checklist para "Pronto":**
- [ ] Endpoint retorna 200 com dados corretos
- [ ] Validação de entrada implementada
- [ ] Testes unitários passando (2+ casos)
- [ ] Documentado no Swagger
- [ ] Sem warnings de linting
- [ ] Code review aprovado

---

### 🎨 Para o Desenvolvedor Frontend
**Leia agora:**
1. [PLANO_ATIVIDADES_FRONTEND.md](PLANO_ATIVIDADES_FRONTEND.md) — Seu roadmap detalhado
2. [ANALISE_GERENCIAL_PLANO_ATIVIDADES.md](ANALISE_GERENCIAL_PLANO_ATIVIDADES.md) (contexto geral)

**Foco Imediato (Semana 1-2):**
- F1.1: UserDashboard com dados reais (10h)
- F1.2: MyAds inline (10h)
- Total: 20 horas

**Checklist para "Pronto":**
- [ ] Componente renderiza sem errors
- [ ] Integrado com API real (não mockado)
- [ ] Loading state + error handling
- [ ] Responsivo (mobile, tablet, desktop)
- [ ] LCP < 2.5s
- [ ] Sem console errors
- [ ] Code review aprovado

---

## 📅 TIMELINE VISUAL

```
FEVEREIRO 2026
└─ 18-22 (Semana 1)
   ├─ Kickoff + Setup
   └─ Fase 1: Backend inicializa (B1.1-B1.3)
   └─ Fase 1: Frontend inicializa (F1.1-F1.2)

FEVEREIRO/MARÇO 2026
└─ 25-1 (Semana 2)
   ├─ Backend: B1.4-B1.5 completo
   ├─ Frontend: F1.3-F1.5 completo
   └─ Deploy Fase 1 em Staging

MARÇO 2026
└─ 4-8 (Semana 3)
   ├─ Backend: B2.1-B2.3 (Busca, Categorias, Denúncias)
   └─ Frontend: F2.1-F2.2 (Search UI, Dashboard Vendas)

MARÇO 2026
└─ 11-15 (Semana 4)
   ├─ Backend: B2.4-B2.5 (Analytics, Notificações)
   ├─ Frontend: F2.3-F2.4 (Notificações, Performance)
   └─ Deploy Fase 2 em Staging

MARÇO 2026
└─ 18-22 (Semana 5)
   ├─ Backend: B3.1-B3.2 (Chat, Reviews)
   └─ Frontend: F3.1-F3.2 (Chat UI, Reviews)

MARÇO/ABRIL 2026
└─ 25-29 (Semana 6)
   ├─ Backend: B3.3-B3.4 (Ofertas, Export)
   ├─ Frontend: F3.3-F3.4 (Ofertas, Share)
   └─ Deploy Fase 3 em Staging

ABRIL 2026
└─ 1-5 (Semana 7)
   ├─ Backend: B4.1-B4.2 (Testes Unitários + Integração)
   └─ Frontend: Inicia F4

ABRIL 2026
└─ 8-12 (Semana 8)
   ├─ Backend: B4.3 (Testes E2E)
   ├─ Frontend: F4.1-F4.3 (Testes completos)
   └─ Deploy Fase 4 em Produção
```

---

## 🔄 Dependências Entre Fases

```
Fase 1 (Stats/Activity/Profile)
│
├─ BLOQUEADOR para: Fase 2 (precisa dados reais)
│
Fase 2 (Busca/Categorias/Denúncias)
│
├─ BLOQUEADOR para: Fase 3 (precisa infra de notificações)
│
Fase 3 (Chat/Reviews/Ofertas)
│
└─ Paralelo com: Fase 4 (últimas 2 semanas)
   (Testes podem começar assim que B2.1 está pronto)
```

---

## 📊 Métricas & KPIs

### Backend
- **Cobertura de Testes**: 0% → 70%
- **Performance**: p95 response < 500ms
- **API Endpoints**: 9 (current) → 26 (final)
- **Database Tables**: 15 (current) → 23 (final)

### Frontend
- **Cobertura de Testes**: 0% → 60%
- **LCP (Largest Contentful Paint)**: 3.2s → 2.5s
- **CLS (Cumulative Layout Shift)**: 0.15 → 0.1
- **Components**: 22 (current) → 35 (final)
- **Pages**: 5 (current) → 8 (final)

### Produto
- **User Retention**: +15% (meta)
- **Items per User**: +25% (meta)
- **Platform Stability**: 99.9% uptime

---

## 📞 Suporte & Escalação

### GitHub Issues
- Template para bugs: [templates/bug_report.md]
- Template para features: [templates/feature_request.md]

### Chat Slack
- **#development**: Daily updates
- **#bugs-critical**: P1 issues only
- **#code-review**: PR discussions

### Documentação Técnica
- Swagger: `http://localhost:3033/docs`
- Storybook: `http://localhost:6006` (após implementação)

---

## ✅ Checklists por Etapa

### Antes de Começar
- [ ] Lê todo o plano
- [ ] Entende as dependências
- [ ] Setup local environment
- [ ] Acesso a GitHub/Jira
- [ ] Acesso a Slack

### During Development
- [ ] 1 commit por sub-tarefa
- [ ] PR description clara
- [ ] Testes escritos + verdes
- [ ] Linting + type check passando
- [ ] 2+ code reviews

### Before Merge
- [ ] Staging deploy validado
- [ ] Nenhum console error
- [ ] Performance OK (LCP/CLS)
- [ ] Documentação atualizada
- [ ] Changelog entrada

### After Deploy
- [ ] Monitora alertas por 24h
- [ ] User feedback coletado
- [ ] Hotfixes se necessário
- [ ] Retro retrospectiva

---

## 🎓 Recursos de Aprendizado

### Backend
- **FastAPI Best Practices**: https://docs.fast api.tiangolo.com
- **SQLAlchemy 2.0**: https://docs.sqlalchemy.org
- **pytest Guide**: https://docs.pytest.org
- **PostgreSQL Full-Text Search**: https://www.postgresql.org/docs/current/textsearch.html

### Frontend
- **React Query v4**: https://tanstack.com/query/latest
- **Vitest Guide**: https://vitest.dev
- **Playwright**: https://playwright.dev
- **Recharts**: https://recharts.org

### DevOps
- **GitHub Actions**: https://docs.github.com/en/actions
- **Docker Compose**: https://docs.docker.com/compose
- **PostgreSQL Optimization**: https://wiki.postgresql.org/wiki/Performance_Optimization

---

## 📝 Changelog

| Data | Versão | Alteração |
|------|--------|-----------|
| 18 fev 2026 | 1.0 | Criação inicial do plano |

---

## 🎯 Próximas Etapas

1. **Hoje**: Compartilhar esta documentação
2. **Amanhã**: Kickoff meeting (30 min)
3. **Semana 1**: Iniciar Fase 1 (Backend + Frontend em paralelo)
4. **Sexta-feira**: Primeira demo para stakeholders

---

*Documentação mantida por: Gerente de Desenvolvimento*  
*Última atualização: 18 de fevereiro de 2026*  
*Próxima revisão: 25 de fevereiro de 2026*

