# Dúvidas - Dev/QA

## 🤔 Dúvidas Técnicas

### Q001: Configuração de Email
**Prioridade**: 🔥 CRÍTICA  
**Data**: [Data Atual]  
**Status**: 🟡 Aguardando Resposta  

#### Pergunta:
Qual serviço de email devemos usar para o sistema de recuperação de senha?

#### Contexto:
- Necessário para AUTH-002
- Sistema de recuperação de senha
- Envio de emails automáticos

#### Opções Consideradas:
1. **Gmail SMTP**: Gratuito, fácil configuração
2. **SendGrid**: Profissional, mais recursos
3. **Amazon SES**: Escalável, custo-benefício
4. **Outro**: Especificar

#### Recomendação:
**SendGrid** para produção, **Gmail SMTP** para desenvolvimento

#### Ação Requerida:
**Coordenador**: Definir serviço de email e fornecer credenciais

---

### Q002: Estrutura de Upload de Arquivos
**Prioridade**: 🟡 MÉDIA  
**Data**: [Data Atual]  
**Status**: 🟡 Aguardando Resposta  

#### Pergunta:
Como devemos estruturar o sistema de upload de imagens?

#### Contexto:
- Necessário para OLX-002
- Upload de fotos de produtos
- Redimensionamento automático

#### Dúvidas Específicas:
1. **Localização**: `/uploads/` ou `/static/uploads/`?
2. **Estrutura**: Por usuário ou por produto?
3. **Nomenclatura**: UUID ou nome original?
4. **Backup**: Como fazer backup das imagens?

#### Proposta:
```
/uploads/
├── products/
│   ├── 2024/
│   │   ├── 01/
│   │   │   ├── uuid1.jpg
│   │   │   └── uuid2.jpg
│   │   └── 02/
│   └── 2025/
└── temp/
    └── temp_uuid.jpg
```

#### Ação Requerida:
**Coordenador**: Aprovar estrutura e configurar servidor

---

### Q003: Validação de Dados
**Prioridade**: 🟡 MÉDIA  
**Data**: [Data Atual]  
**Status**: 🟡 Aguardando Resposta  

#### Pergunta:
Quais validações específicas devemos implementar?

#### Contexto:
- Necessário para todas as tarefas
- Segurança e qualidade de dados
- Experiência do usuário

#### Validações Propostas:

##### Para Usuários:
- [ ] Email: formato válido, domínio permitido
- [ ] Senha: mínimo 8 caracteres, complexidade
- [ ] Telefone: formato brasileiro
- [ ] CPF: validação de dígitos

##### Para Produtos:
- [ ] Título: máximo 100 caracteres
- [ ] Descrição: máximo 500 caracteres
- [ ] Preço: positivo, máximo 2 casas decimais
- [ ] Categoria: lista pré-definida
- [ ] Imagem: JPG/PNG/WebP, máximo 5MB

##### Para Posts:
- [ ] Conteúdo: máximo 1000 caracteres
- [ ] Filtro de palavras inadequadas
- [ ] Validação de links

#### Ação Requerida:
**P.O.**: Aprovar validações e definir regras de negócio

---

## 🔧 Dúvidas de Implementação

### Q004: Estrutura de Testes
**Prioridade**: 🟡 MÉDIA  
**Data**: [Data Atual]  
**Status**: 🟡 Aguardando Resposta  

#### Pergunta:
Como estruturar os testes do projeto?

#### Contexto:
- Necessário para QA-001, QA-002
- Cobertura de testes > 80%
- Testes automatizados

#### Estrutura Proposta:
```
tests/
├── unit/
│   ├── test_auth.py
│   ├── test_marketplace.py
│   └── test_communication.py
├── integration/
│   ├── test_api_endpoints.py
│   ├── test_database.py
│   └── test_file_upload.py
├── e2e/
│   ├── test_user_flow.py
│   └── test_marketplace_flow.py
└── fixtures/
    ├── test_data.json
    └── test_images/
```

#### Ferramentas Propostas:
- **Unit**: pytest
- **Integration**: pytest + requests
- **E2E**: playwright
- **Coverage**: pytest-cov

#### Ação Requerida:
**Coordenador**: Aprovar estrutura e ferramentas

---

### Q005: Configuração de Ambiente
**Prioridade**: 🟡 MÉDIA  
**Data**: [Data Atual]  
**Status**: 🟡 Aguardando Resposta  

#### Pergunta:
Como configurar diferentes ambientes?

#### Contexto:
- Desenvolvimento, teste, produção
- Variáveis de ambiente
- Configurações específicas

#### Configurações Necessárias:

##### Desenvolvimento:
```env
DATABASE_URL=postgresql+asyncpg://user:pass@localhost:5432/condessa_dev
SECRET_KEY=dev-secret-key
DEBUG=True
EMAIL_SERVICE=gmail
UPLOAD_PATH=./uploads
```

##### Produção:
```env
DATABASE_URL=postgresql+asyncpg://user:pass@prod-host:5432/condessa_prod
SECRET_KEY=prod-secret-key
DEBUG=False
EMAIL_SERVICE=sendgrid
UPLOAD_PATH=/var/uploads
```

#### Ação Requerida:
**Coordenador**: Definir configurações de ambiente

---

## 📋 Dúvidas de Negócio

### Q006: Política de Moderação
**Prioridade**: 🟡 MÉDIA  
**Data**: [Data Atual]  
**Status**: 🟡 Aguardando Resposta  

#### Pergunta:
Como implementar moderação de conteúdo?

#### Contexto:
- Necessário para Xuittwer e ReclameAli
- Conteúdo inadequado
- Spam e abuso

#### Opções:
1. **Automática**: Filtros de palavras, IA
2. **Manual**: Moderadores humanos
3. **Híbrida**: Automática + manual
4. **Comunidade**: Usuários reportam

#### Recomendação:
**Híbrida**: Filtros automáticos + relatórios de usuários

#### Ação Requerida:
**P.O.**: Definir política de moderação

---

### Q007: Notificações
**Prioridade**: 🟡 MÉDIA  
**Data**: [Data Atual]  
**Status**: 🟡 Aguardando Resposta  

#### Pergunta:
Como implementar sistema de notificações?

#### Contexto:
- Necessário para todas as funcionalidades
- Engajamento dos usuários
- Comunicação em tempo real

#### Tipos de Notificação:
- **Email**: Recuperação de senha, novos posts
- **Push**: Notificações do navegador
- **In-app**: Notificações dentro da plataforma
- **SMS**: Para casos críticos

#### Implementação Proposta:
1. **Backend**: Sistema de notificações
2. **Frontend**: Service Worker para push
3. **Database**: Tabela de notificações
4. **Queue**: Sistema de filas para envio

#### Ação Requerida:
**P.O.**: Definir tipos e frequência de notificações

---

## 📊 Estatísticas de Dúvidas

### Por Prioridade:
- 🔥 Críticas: 1
- 🟡 Médias: 6
- 🟢 Baixas: 0

### Por Status:
- 🟡 Aguardando Resposta: 7
- 🟢 Respondidas: 0
- 🔴 Bloqueadas: 0

### Por Categoria:
- **Técnicas**: 3
- **Implementação**: 2
- **Negócio**: 2

## 🎯 Próximas Ações

### Para Coordenador:
1. **Urgente**: Responder Q001 (Email)
2. **Importante**: Responder Q002 (Upload)
3. **Revisar**: Q004 (Testes)

### Para P.O.:
1. **Revisar**: Q003 (Validações)
2. **Definir**: Q006 (Moderação)
3. **Decidir**: Q007 (Notificações)

## 📝 Template para Novas Dúvidas

```markdown
### QXXX: [Título da Dúvida]
**Prioridade**: [CRÍTICA/MÉDIA/BAIXA]  
**Data**: [Data]  
**Status**: [Aguardando Resposta/Respondida/Bloqueada]  

#### Pergunta:
[Pergunta específica]

#### Contexto:
[Contexto e background]

#### Opções/Propostas:
[Opções ou propostas]

#### Ação Requerida:
[Quem deve responder e como]
```

## 📞 Escalação de Dúvidas

### Quando Escalar:
- Dúvida crítica por mais de 4 horas
- Dúvida afeta múltiplas tarefas
- Resposta não encontrada
- Conflito entre opções

### Como Escalar:
1. **Coordenador**: Via arquivo de status
2. **P.O.**: Via arquivo de atividades
3. **Urgente**: Comunicação direta
