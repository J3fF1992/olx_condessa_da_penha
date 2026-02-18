# Atividades para Coordenador - Sprint Atual

## 🎯 Objetivo do Sprint
Implementar as funcionalidades core do ecossistema Condessa da Penha, focando na experiência do usuário e estabilidade da plataforma.

## 📋 Atividades Prioritárias para Coordenação

### 1. 🔐 SISTEMA DE AUTENTICAÇÃO
**Prioridade**: 🔥 CRÍTICA
**Responsável**: Dev/QA
**Prazo**: 3 dias

#### Tarefas Técnicas:
- [ ] **AUTH-001**: Implementar middleware de autenticação JWT
- [ ] **AUTH-002**: Criar sistema de refresh tokens
- [ ] **AUTH-003**: Implementar recuperação de senha
- [ ] **AUTH-004**: Adicionar validação de força de senha
- [ ] **AUTH-005**: Implementar rate limiting para login

#### Critérios de Aceitação:
- Login seguro com JWT
- Diferentes níveis de acesso funcionando
- Rate limiting ativo
- Testes de segurança passando

#### Arquivos para Revisar:
- `backend/security/app/services/security.py`
- `backend/security/app/route/route.py`
- `front/app/src/components/auth/`

---

### 2. 🛒 MARKETPLACE OLXIQUE - MVP
**Prioridade**: 🔥 CRÍTICA  
**Responsável**: Dev/QA
**Prazo**: 5 dias

#### Tarefas Técnicas:
- [ ] **OLX-001**: Implementar CRUD completo de itens
- [ ] **OLX-002**: Sistema de upload de imagens
- [ ] **OLX-003**: Implementar busca e filtros
- [ ] **OLX-004**: Interface responsiva para mobile
- [ ] **OLX-005**: Sistema de categorias dinâmico

#### Critérios de Aceitação:
- Cadastro de produtos com foto
- Listagem paginada
- Busca por texto e categoria
- Interface mobile-first
- Performance < 2s para carregamento

#### Arquivos para Revisar:
- `backend/security/app/route/homepage/route_home.py`
- `front/app/src/components/olxique/`
- `backend/security/app/database/homepage/models_home.py`

---

### 3. 💬 SISTEMA XUITTWER - BÁSICO
**Prioridade**: 🟡 MÉDIA
**Responsável**: Dev/QA  
**Prazo**: 4 dias

#### Tarefas Técnicas:
- [ ] **XUI-001**: Criar modelo de posts/mensagens
- [ ] **XUI-002**: Implementar feed de mensagens
- [ ] **XUI-003**: Sistema de comentários
- [ ] **XUI-004**: Notificações básicas
- [ ] **XUI-005**: Interface de chat

#### Critérios de Aceitação:
- Feed de mensagens funcionando
- Comentários em posts
- Notificações em tempo real
- Interface intuitiva

#### Arquivos para Criar/Modificar:
- `backend/security/app/database/homepage/models_xuittwer.py`
- `backend/security/app/route/homepage/route_xuittwer.py`
- `front/app/src/components/xuittwer/`

---

### 4. 🍕 SISTEMA WEFOOD - ACOMPANHAMENTO
**Prioridade**: 🟡 MÉDIA
**Responsável**: Dev/QA
**Prazo**: 3 dias

#### Tarefas Técnicas:
- [ ] **WEF-001**: Modelo de pedidos de delivery
- [ ] **WEF-002**: Sistema de status de pedidos
- [ ] **WEF-003**: Histórico de pedidos
- [ ] **WEF-004**: Notificações de status
- [ ] **WEF-005**: Dashboard de acompanhamento

#### Critérios de Aceitação:
- Cadastro de pedidos
- Status em tempo real
- Histórico completo
- Notificações push

---

### 5. 📝 PORTAL RECLAMEALI
**Prioridade**: 🟢 BAIXA
**Responsável**: Dev/QA
**Prazo**: 4 dias

#### Tarefas Técnicas:
- [ ] **REC-001**: Modelo de reclamações
- [ ] **REC-002**: Formulário de reclamação
- [ ] **REC-003**: Sistema de categorização
- [ ] **REC-004**: Acompanhamento de status
- [ ] **REC-005**: Painel administrativo

#### Critérios de Aceitação:
- Formulário completo de reclamação
- Categorização automática
- Status tracking
- Resposta da administração

---

## 🎯 Diretrizes para Coordenação

### Priorização:
1. **Segurança primeiro**: Autenticação deve ser robusta
2. **UX mobile**: Interface deve funcionar perfeitamente no celular
3. **Performance**: Tempo de resposta < 2s
4. **Qualidade**: Cobertura de testes > 80%

### Critérios de Qualidade:
- [ ] Código limpo e documentado
- [ ] Testes unitários para todas as funções
- [ ] Testes de integração para APIs
- [ ] Validação de segurança
- [ ] Performance otimizada

### Comunicação:
- **Daily**: Status das tarefas via arquivo de status
- **Blockers**: Reportar imediatamente via arquivo de blockers
- **Dúvidas**: Usar arquivo de dúvidas para esclarecimentos

## 📊 Métricas de Acompanhamento

### Progresso Diário:
- Tarefas concluídas
- Tarefas em andamento  
- Bloqueadores identificados
- Tempo estimado vs real

### Qualidade:
- Bugs encontrados
- Testes falhando
- Performance issues
- Security vulnerabilities

## 🚨 Alertas e Bloqueadores

### Bloqueadores Críticos:
- Dependências externas não disponíveis
- APIs de terceiros com limitações
- Problemas de infraestrutura
- Questões de segurança

### Alertas de Qualidade:
- Cobertura de testes < 70%
- Performance degradada
- Vulnerabilidades de segurança
- Bugs críticos em produção

## 📝 Próximos Passos

1. **Coordenação deve**:
   - Revisar todas as tarefas
   - Atribuir responsáveis
   - Definir cronograma detalhado
   - Configurar sistema de acompanhamento

2. **Dev/QA deve**:
   - Confirmar entendimento das tarefas
   - Reportar estimativas de tempo
   - Identificar dependências
   - Começar implementação

3. **P.O. deve**:
   - Validar prioridades
   - Aprovar cronograma
   - Fornecer feedback contínuo
   - Validar entregas
