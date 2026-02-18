# Bloqueadores - Dev/QA

## 🚨 Bloqueadores Ativos

### BLOQ-001: Configuração de Email
**Prioridade**: 🔥 CRÍTICA  
**Tarefa Afetada**: AUTH-002  
**Data**: [Data Atual]  
**Status**: 🔴 Ativo  

#### Descrição:
Necessário configurar serviço de email para sistema de recuperação de senha.

#### Impacto:
- AUTH-002 não pode ser iniciado
- Sistema de recuperação de senha bloqueado
- Usuários não conseguirão recuperar senhas

#### Solução Necessária:
- Configurar SMTP server
- Definir credenciais de email
- Testar envio de emails

#### Ação Requerida:
**Coordenador**: Configurar serviço de email ou fornecer credenciais

#### Estimativa de Resolução:
- **Tempo**: 2 horas
- **Responsável**: Infraestrutura/Coordenador

---

### BLOQ-002: Servidor de Arquivos
**Prioridade**: 🟡 MÉDIA  
**Tarefa Afetada**: OLX-002  
**Data**: [Data Atual]  
**Status**: 🔴 Ativo  

#### Descrição:
Necessário configurar servidor de arquivos para upload de imagens.

#### Impacto:
- OLX-002 não pode ser iniciado
- Sistema de upload de imagens bloqueado
- Marketplace sem funcionalidade de fotos

#### Solução Necessária:
- Configurar diretório de uploads
- Definir permissões de acesso
- Configurar redimensionamento de imagens

#### Ação Requerida:
**Coordenador**: Configurar servidor de arquivos ou fornecer acesso

#### Estimativa de Resolução:
- **Tempo**: 1 hora
- **Responsável**: Infraestrutura/Coordenador

---

## ⚠️ Riscos Identificados

### RISK-001: Complexidade de Testes
**Prioridade**: 🟡 MÉDIA  
**Tarefa Afetada**: QA-001, QA-002  
**Data**: [Data Atual]  
**Status**: 🟡 Monitorando  

#### Descrição:
Testes de integração podem ser mais complexos que estimado.

#### Impacto:
- QA-001 pode atrasar
- Cobertura de testes pode ser insuficiente
- Qualidade pode ser comprometida

#### Mitigação:
- Revisar estimativas de testes
- Priorizar testes críticos
- Buscar ajuda externa se necessário

#### Ação Requerida:
**Dev/QA**: Revisar estimativas e planejar testes

---

### RISK-002: Performance do Banco
**Prioridade**: 🟡 MÉDIA  
**Tarefa Afetada**: OLX-003  
**Data**: [Data Atual]  
**Status**: 🟡 Monitorando  

#### Descrição:
Sistema de busca pode ter problemas de performance.

#### Impacto:
- OLX-003 pode atrasar
- Performance pode ser degradada
- Experiência do usuário comprometida

#### Mitigação:
- Implementar índices no banco
- Otimizar queries
- Considerar cache

#### Ação Requerida:
**Dev/QA**: Planejar otimizações de performance

---

## 📋 Bloqueadores Resolvidos

### BLOQ-003: Configuração do Banco de Dados
**Prioridade**: 🔥 CRÍTICA  
**Tarefa Afetada**: Todas  
**Data**: [Data Anterior]  
**Status**: 🟢 Resolvido  

#### Descrição:
Configuração inicial do PostgreSQL estava pendente.

#### Solução Aplicada:
- PostgreSQL configurado
- Conexão testada
- Migrações funcionando

#### Tempo de Resolução:
- **Tempo**: 4 horas
- **Responsável**: Infraestrutura

---

## 🔄 Ações em Andamento

### Ação-001: Configuração de Email
**Responsável**: Coordenador  
**Prazo**: 2 dias  
**Status**: 🟡 Em Andamento  

#### Progresso:
- [x] Identificado provedor de email
- [x] Credenciais solicitadas
- [ ] Configuração em andamento
- [ ] Teste de envio pendente

---

### Ação-002: Servidor de Arquivos
**Responsável**: Coordenador  
**Prazo**: 1 dia  
**Status**: 🟡 Em Andamento  

#### Progresso:
- [x] Diretório de uploads criado
- [x] Permissões configuradas
- [ ] Teste de upload pendente

---

## 📊 Estatísticas de Bloqueadores

### Por Prioridade:
- 🔥 Críticos: 2
- 🟡 Médios: 2
- 🟢 Baixos: 0

### Por Status:
- 🔴 Ativos: 2
- 🟡 Em Resolução: 2
- 🟢 Resolvidos: 1

### Tempo Médio de Resolução:
- **Críticos**: 3 horas
- **Médios**: 1.5 horas
- **Baixos**: N/A

## 🎯 Próximas Ações

### Para Coordenador:
1. **Urgente**: Resolver BLOQ-001 (Email)
2. **Importante**: Resolver BLOQ-002 (Arquivos)
3. **Monitorar**: Riscos identificados

### Para Dev/QA:
1. **Continuar**: Tarefas não bloqueadas
2. **Preparar**: Tarefas que serão desbloqueadas
3. **Comunicar**: Novos bloqueadores identificados

## 📞 Escalação

### Quando Escalar:
- Bloqueador crítico por mais de 4 horas
- Múltiplos bloqueadores simultâneos
- Bloqueador afeta múltiplas tarefas
- Solução não encontrada em 2 horas

### Como Escalar:
1. **Coordenador**: Via arquivo de status
2. **P.O.**: Via arquivo de atividades
3. **Urgente**: Comunicação direta

## 📝 Template para Novos Bloqueadores

```markdown
### BLOQ-XXX: [Título do Bloqueador]
**Prioridade**: [CRÍTICA/MÉDIA/BAIXA]  
**Tarefa Afetada**: [Tarefa]  
**Data**: [Data]  
**Status**: [Ativo/Em Resolução/Resolvido]  

#### Descrição:
[Descrição detalhada do bloqueador]

#### Impacto:
[Impacto nas tarefas e prazos]

#### Solução Necessária:
[Solução ou ação necessária]

#### Ação Requerida:
[Quem deve resolver e como]

#### Estimativa de Resolução:
- **Tempo**: [X horas]
- **Responsável**: [Responsável]
```
