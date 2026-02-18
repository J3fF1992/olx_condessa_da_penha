# Tarefas para Dev/QA - Sprint Atual

## 📅 Sprint: MVP Condessa da Penha
**Duração**: 2 semanas  
**Início**: Hoje  
**Fim**: 2 semanas  

## 🎯 Objetivos do Sprint
Implementar funcionalidades core do ecossistema com foco em:
- Segurança e autenticação robusta
- Marketplace funcional (OLXique)
- Comunicação básica (Xuittwer)
- Performance e qualidade

---

## 🔥 TAREFAS CRÍTICAS (Prioridade 1)

### AUTH-001: Middleware de Autenticação JWT
**Responsável**: Dev  
**Estimativa**: 4 horas  
**Prazo**: 1 dia  

#### Descrição:
Implementar middleware robusto de autenticação JWT com:
- Validação de token em todas as rotas protegidas
- Refresh token automático
- Rate limiting para tentativas de login
- Logs de segurança

#### Critérios de Aceitação:
- [ ] Middleware valida JWT em todas as rotas protegidas
- [ ] Refresh token funciona automaticamente
- [ ] Rate limiting: máximo 5 tentativas por minuto
- [ ] Logs de tentativas de login são registrados
- [ ] Testes unitários cobrem 100% do middleware

#### Arquivos para Modificar:
- `backend/security/app/services/security.py`
- `backend/security/app/route/route.py`
- `backend/security/app/services/guards.py`

#### Testes Obrigatórios:
```python
def test_jwt_middleware_valid_token()
def test_jwt_middleware_invalid_token()
def test_jwt_middleware_expired_token()
def test_rate_limiting_login_attempts()
```

---

### AUTH-002: Sistema de Recuperação de Senha
**Responsável**: Dev  
**Estimativa**: 6 horas  
**Prazo**: 1 dia  

#### Descrição:
Implementar sistema completo de recuperação de senha:
- Geração de token de recuperação
- Envio de email com link
- Validação de token
- Reset de senha seguro

#### Critérios de Aceitação:
- [ ] Endpoint `/forgot-password` gera token
- [ ] Email é enviado com link de recuperação
- [ ] Token expira em 1 hora
- [ ] Endpoint `/reset-password` valida token
- [ ] Nova senha é hasheada corretamente

#### Arquivos para Criar/Modificar:
- `backend/security/app/route/route.py` (novos endpoints)
- `backend/security/app/services/email_service.py` (novo)
- `backend/security/app/services/security.py`

---

### OLX-001: CRUD Completo de Itens
**Responsável**: Dev  
**Estimativa**: 8 horas  
**Prazo**: 2 dias  

#### Descrição:
Implementar CRUD completo para o marketplace:
- Create: Cadastro de itens com validação
- Read: Listagem com paginação e filtros
- Update: Edição de itens (apenas owner)
- Delete: Remoção de itens (apenas owner)

#### Critérios de Aceitação:
- [ ] POST `/items` cria item com validação completa
- [ ] GET `/items` lista com paginação (20 por página)
- [ ] GET `/items/{id}` busca item específico
- [ ] PUT `/items/{id}` atualiza apenas se for owner
- [ ] DELETE `/items/{id}` remove apenas se for owner
- [ ] Validação de dados com Pydantic
- [ ] Tratamento de erros padronizado

#### Arquivos para Modificar:
- `backend/security/app/route/homepage/route_home.py`
- `backend/security/app/services/crud.py`
- `backend/security/app/database/homepage/models_home.py`

#### Testes Obrigatórios:
```python
def test_create_item_success()
def test_create_item_invalid_data()
def test_get_items_pagination()
def test_get_item_by_id()
def test_update_item_owner_only()
def test_delete_item_owner_only()
```

---

### OLX-002: Sistema de Upload de Imagens
**Responsável**: Dev  
**Estimativa**: 6 horas  
**Prazo**: 1 dia  

#### Descrição:
Implementar sistema de upload de imagens para produtos:
- Upload de arquivos
- Validação de tipo e tamanho
- Redimensionamento automático
- Armazenamento seguro

#### Critérios de Aceitação:
- [ ] Upload aceita apenas JPG, PNG, WebP
- [ ] Tamanho máximo: 5MB
- [ ] Redimensionamento para 800x600px
- [ ] Armazenamento em `/uploads/`
- [ ] Validação de segurança (não executáveis)

#### Arquivos para Criar/Modificar:
- `backend/security/app/services/file_service.py` (novo)
- `backend/security/app/route/homepage/route_home.py`
- `backend/security/app/utils/image_processor.py` (novo)

---

## 🟡 TAREFAS IMPORTANTES (Prioridade 2)

### OLX-003: Sistema de Busca e Filtros
**Responsável**: Dev  
**Estimativa**: 6 horas  
**Prazo**: 1 dia  

#### Descrição:
Implementar busca avançada no marketplace:
- Busca por texto (título e descrição)
- Filtros por categoria
- Filtros por preço
- Filtros por condição
- Ordenação (preço, data, relevância)

#### Critérios de Aceitação:
- [ ] Busca por texto funciona em título e descrição
- [ ] Filtros por categoria funcionam
- [ ] Filtros por faixa de preço funcionam
- [ ] Ordenação por preço (menor/maior)
- [ ] Ordenação por data (mais recente/antigo)
- [ ] Performance: busca < 500ms

#### Arquivos para Modificar:
- `backend/security/app/route/homepage/route_home.py`
- `backend/security/app/services/crud.py`

---

### XUI-001: Modelo de Posts/Mensagens
**Responsável**: Dev  
**Estimativa**: 4 horas  
**Prazo**: 1 dia  

#### Descrição:
Criar modelo de dados para sistema de comunicação:
- Tabela de posts
- Tabela de comentários
- Relacionamentos com usuários
- Campos de auditoria

#### Critérios de Aceitação:
- [ ] Modelo Post com campos necessários
- [ ] Modelo Comment com relacionamento
- [ ] Índices para performance
- [ ] Campos de auditoria (created_at, updated_at)
- [ ] Migração do banco criada

#### Arquivos para Criar:
- `backend/security/app/database/homepage/models_xuittwer.py`
- `backend/security/app/database/migrations/` (novo)

---

### XUI-002: Feed de Mensagens
**Responsável**: Dev  
**Estimativa**: 8 horas  
**Prazo**: 2 dias  

#### Descrição:
Implementar feed de mensagens do Xuittwer:
- Listagem de posts em ordem cronológica
- Paginação do feed
- Informações do autor
- Contagem de comentários

#### Critérios de Aceitação:
- [ ] GET `/posts` lista posts paginados
- [ ] POST `/posts` cria novo post
- [ ] Posts ordenados por data (mais recente primeiro)
- [ ] Informações do autor incluídas
- [ ] Contagem de comentários por post

#### Arquivos para Criar/Modificar:
- `backend/security/app/route/homepage/route_xuittwer.py` (novo)
- `backend/security/app/services/crud.py`

---

## 🟢 TAREFAS SECUNDÁRIAS (Prioridade 3)

### WEF-001: Modelo de Pedidos de Delivery
**Responsável**: Dev  
**Estimativa**: 3 horas  
**Prazo**: 1 dia  

#### Descrição:
Criar modelo de dados para sistema WeFood:
- Tabela de pedidos
- Status de pedidos
- Relacionamento com usuários
- Campos de tracking

#### Critérios de Aceitação:
- [ ] Modelo Order com campos necessários
- [ ] Enum de status (pendente, confirmado, em_preparo, saiu_entrega, entregue)
- [ ] Relacionamento com User
- [ ] Campos de tracking (código, data_entrega)

#### Arquivos para Criar:
- `backend/security/app/database/homepage/models_wefood.py`

---

### REC-001: Modelo de Reclamações
**Responsável**: Dev  
**Estimativa**: 3 horas  
**Prazo**: 1 dia  

#### Descrição:
Criar modelo de dados para sistema ReclameAli:
- Tabela de reclamações
- Categorias de problemas
- Status de reclamações
- Relacionamento com usuários

#### Critérios de Aceitação:
- [ ] Modelo Complaint com campos necessários
- [ ] Enum de categorias (limpeza, segurança, manutenção, etc.)
- [ ] Enum de status (aberta, em_andamento, resolvida, fechada)
- [ ] Relacionamento com User

#### Arquivos para Criar:
- `backend/security/app/database/homepage/models_reclameali.py`

---

## 📋 TAREFAS DE QA

### QA-001: Testes de Integração
**Responsável**: QA  
**Estimativa**: 8 horas  
**Prazo**: 2 dias  

#### Descrição:
Implementar testes de integração para todas as funcionalidades:
- Testes de API endpoints
- Testes de banco de dados
- Testes de autenticação
- Testes de performance

#### Critérios de Aceitação:
- [ ] Todos os endpoints testados
- [ ] Cenários de sucesso e erro cobertos
- [ ] Testes de autenticação funcionando
- [ ] Performance validada (< 2s)
- [ ] Cobertura de testes > 80%

#### Arquivos para Criar:
- `backend/security/tests/` (estrutura completa)
- `backend/security/tests/test_auth.py`
- `backend/security/tests/test_marketplace.py`
- `backend/security/tests/test_communication.py`

---

### QA-002: Testes de Segurança
**Responsável**: QA  
**Estimativa**: 4 horas  
**Prazo**: 1 dia  

#### Descrição:
Implementar testes de segurança:
- Testes de autenticação
- Testes de autorização
- Testes de validação de dados
- Testes de rate limiting

#### Critérios de Aceitação:
- [ ] Tentativas de login inválidas bloqueadas
- [ ] Acesso não autorizado bloqueado
- [ ] Dados maliciosos rejeitados
- [ ] Rate limiting funcionando
- [ ] Logs de segurança gerados

---

## 📊 CRONOGRAMA DETALHADO

### Semana 1:
- **Dia 1**: AUTH-001, AUTH-002
- **Dia 2**: OLX-001, OLX-002
- **Dia 3**: OLX-003, XUI-001
- **Dia 4**: XUI-002, WEF-001
- **Dia 5**: REC-001, QA-001 (início)

### Semana 2:
- **Dia 1**: QA-001 (continuação)
- **Dia 2**: QA-002, correções
- **Dia 3**: Testes finais
- **Dia 4**: Deploy e validação
- **Dia 5**: Entrega e documentação

## 🚨 BLOQUEADORES E DEPENDÊNCIAS

### Dependências Externas:
- [ ] Configuração de email para recuperação de senha
- [ ] Servidor de arquivos para upload de imagens
- [ ] Banco de dados PostgreSQL configurado

### Bloqueadores Potenciais:
- [ ] APIs de terceiros indisponíveis
- [ ] Problemas de infraestrutura
- [ ] Questões de segurança não resolvidas

## 📝 ENTREGÁVEIS

### Para cada tarefa:
- [ ] Código implementado e testado
- [ ] Testes unitários passando
- [ ] Documentação atualizada
- [ ] Code review aprovado

### Para o sprint:
- [ ] Todas as funcionalidades implementadas
- [ ] Testes de integração passando
- [ ] Performance validada
- [ ] Segurança validada
- [ ] Deploy em ambiente de produção

## 📞 COMUNICAÇÃO

### Daily Reports:
- Status das tarefas
- Bloqueadores identificados
- Tempo estimado vs real
- Próximos passos

### Escalação:
- Bloqueadores críticos: reportar imediatamente
- Questões técnicas: usar arquivo de dúvidas
- Mudanças de escopo: validar com P.O.
