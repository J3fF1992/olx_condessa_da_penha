# Fluxo de Comunicação - Agentes IA

## 🎯 Visão Geral
Sistema de comunicação entre 3 agentes IA para desenvolvimento do ecossistema Condessa da Penha:
- **P.O. (Product Owner)**: Define prioridades e backlog
- **Coordenador**: Planeja e atribui tarefas
- **Dev/QA**: Implementa e testa funcionalidades

## 📁 Estrutura de Pastas

```
agents/
├── po/                          # Product Owner
│   ├── README.md               # Papel e responsabilidades
│   ├── backlog.md              # Backlog do produto
│   └── activities_for_coordinator.md  # Atividades para coordenador
├── coordinator/                 # Coordenador
│   ├── README.md               # Papel e responsabilidades
│   └── tasks_for_dev.md        # Tarefas para dev/qa
├── dev/                        # Dev/QA
│   ├── README.md               # Papel e responsabilidades
│   ├── status_report.md        # Status e progresso
│   ├── blockers.md             # Bloqueadores identificados
│   └── questions.md            # Dúvidas técnicas e de negócio
└── COMMUNICATION_FLOW.md       # Este arquivo
```

## 🔄 Fluxo de Comunicação

### 1. **P.O. → Coordenador**
**Arquivo**: `po/activities_for_coordinator.md`
**Conteúdo**:
- Prioridades do sprint
- Atividades críticas
- Critérios de aceitação
- Métricas de sucesso

**Frequência**: Diária
**Ação**: Coordenador revisa e planeja

### 2. **Coordenador → Dev/QA**
**Arquivo**: `coordinator/tasks_for_dev.md`
**Conteúdo**:
- Tarefas detalhadas
- Estimativas de tempo
- Critérios de qualidade
- Cronograma

**Frequência**: Diária
**Ação**: Dev/QA implementa

### 3. **Dev/QA → Coordenador**
**Arquivo**: `dev/status_report.md`
**Conteúdo**:
- Status das tarefas
- Progresso diário
- Métricas de qualidade
- Próximos passos

**Frequência**: Diária
**Ação**: Coordenador acompanha

### 4. **Dev/QA → P.O.**
**Arquivo**: `dev/questions.md`
**Conteúdo**:
- Dúvidas de negócio
- Validações necessárias
- Decisões pendentes
- Escalação de problemas

**Frequência**: Conforme necessário
**Ação**: P.O. responde e valida

## 📋 Tipos de Comunicação

### 🔥 **Crítica** (Resposta em 2 horas)
- Bloqueadores que param o desenvolvimento
- Problemas de segurança
- Bugs críticos em produção
- Dependências externas indisponíveis

### 🟡 **Importante** (Resposta em 4 horas)
- Dúvidas técnicas complexas
- Mudanças de escopo
- Problemas de performance
- Questões de qualidade

### 🟢 **Normal** (Resposta em 8 horas)
- Dúvidas de implementação
- Sugestões de melhoria
- Documentação
- Treinamento

## 🎯 Responsabilidades por Agente

### **P.O. (Product Owner)**
- ✅ Definir backlog e prioridades
- ✅ Validar funcionalidades
- ✅ Aprovar mudanças de escopo
- ✅ Responder dúvidas de negócio
- ✅ Validar entregas

### **Coordenador**
- ✅ Receber atividades do P.O.
- ✅ Planejar e atribuir tarefas
- ✅ Acompanhar progresso
- ✅ Resolver bloqueadores
- ✅ Reportar status ao P.O.

### **Dev/QA**
- ✅ Receber tarefas do coordenador
- ✅ Implementar funcionalidades
- ✅ Escrever testes
- ✅ Reportar progresso
- ✅ Identificar bloqueadores

## 📊 Métricas de Comunicação

### **Eficiência**
- Tempo médio de resposta: < 4 horas
- Taxa de resolução: > 90%
- Bloqueadores críticos: < 2 por sprint

### **Qualidade**
- Clareza das comunicações: 5/5
- Precisão das estimativas: ±20%
- Satisfação dos agentes: > 8/10

## 🚨 Escalação

### **Nível 1**: Dev/QA → Coordenador
- Bloqueadores técnicos
- Dúvidas de implementação
- Problemas de qualidade

### **Nível 2**: Coordenador → P.O.
- Mudanças de escopo
- Dependências externas
- Decisões de negócio

### **Nível 3**: P.O. → Stakeholders
- Mudanças de produto
- Recursos adicionais
- Prazos críticos

## 📝 Templates de Comunicação

### **Status Report (Dev/QA)**
```markdown
## Status Report - [Data]
**Sprint**: [Nome do Sprint]
**Status Geral**: [🟢/🟡/🔴]

### Tarefas Atuais
- [Tarefa]: [Status] - [Progresso]%
- [Tarefa]: [Status] - [Progresso]%

### Bloqueadores
- [Bloqueador]: [Descrição]
- [Bloqueador]: [Descrição]

### Próximos Passos
1. [Ação 1]
2. [Ação 2]
3. [Ação 3]
```

### **Atividades (P.O.)**
```markdown
## Atividades para Coordenador - [Data]
**Sprint**: [Nome do Sprint]
**Prioridade**: [🔥/🟡/🟢]

### Atividades Críticas
- [Atividade]: [Descrição] - [Prazo]
- [Atividade]: [Descrição] - [Prazo]

### Critérios de Aceitação
- [Critério 1]
- [Critério 2]
- [Critério 3]

### Métricas de Sucesso
- [Métrica 1]: [Valor]
- [Métrica 2]: [Valor]
```

## 🔄 Ciclo de Comunicação

### **Diário (9h)**
1. **Dev/QA** atualiza `status_report.md`
2. **Coordenador** revisa e responde
3. **P.O.** valida prioridades

### **Semanal (Segunda-feira)**
1. **P.O.** define atividades da semana
2. **Coordenador** planeja tarefas
3. **Dev/QA** confirma capacidade

### **Sprint (Início/Fim)**
1. **P.O.** define objetivos do sprint
2. **Coordenador** cria cronograma
3. **Dev/QA** implementa e testa
4. **Todos** fazem retrospectiva

## 📞 Contatos de Emergência

### **Bloqueador Crítico**
1. **Dev/QA** → **Coordenador** (imediato)
2. **Coordenador** → **P.O.** (2h)
3. **P.O.** → **Stakeholders** (4h)

### **Dúvida Técnica**
1. **Dev/QA** → **Coordenador** (4h)
2. **Coordenador** → **P.O.** (8h)

### **Mudança de Escopo**
1. **Dev/QA** → **Coordenador** (imediato)
2. **Coordenador** → **P.O.** (imediato)
3. **P.O.** → **Stakeholders** (24h)

## 🎯 Próximos Passos

1. **Implementar** sistema de notificações
2. **Configurar** métricas automáticas
3. **Treinar** agentes no fluxo
4. **Otimizar** comunicação
5. **Escalar** para mais agentes
