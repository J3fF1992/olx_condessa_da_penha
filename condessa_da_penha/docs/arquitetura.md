# Arquitetura do Sistema - Condessa da Penha

## Visão Geral da Arquitetura

O ecossistema Condessa da Penha foi projetado seguindo uma arquitetura de **aplicação web moderna** com separação clara entre frontend e backend, utilizando tecnologias atuais e boas práticas de desenvolvimento.

## Diagrama de Arquitetura

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (React)       │◄──►│   (FastAPI)     │◄──►│   (PostgreSQL)  │
│                 │    │                 │    │                 │
│ • React 18      │    │ • FastAPI       │    │ • PostgreSQL    │
│ • Vite          │    │ • SQLAlchemy    │    │ • AsyncPG       │
│ • Tailwind CSS  │    │ • JWT Auth      │    │ • UUID Support  │
│ • React Router  │    │ • Uvicorn       │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Componentes Principais

### 1. Frontend (React)
- **Framework**: React 18 com Vite
- **Estilização**: Tailwind CSS
- **Roteamento**: React Router DOM
- **HTTP Client**: Axios
- **UI Components**: Chakra UI, Lucide React

### 2. Backend (FastAPI)
- **Framework**: FastAPI com Uvicorn
- **ORM**: SQLAlchemy (Async)
- **Autenticação**: JWT com OAuth2
- **Banco de Dados**: PostgreSQL com AsyncPG
- **Validação**: Pydantic

### 3. Banco de Dados (PostgreSQL)
- **Tipo**: Relacional com suporte a UUID
- **Conexão**: AsyncPG para operações assíncronas
- **Migrações**: Alembic

## Padrões Arquiteturais

### 1. **Separation of Concerns**
- Frontend focado na interface do usuário
- Backend responsável pela lógica de negócio e API
- Banco de dados para persistência

### 2. **RESTful API**
- Endpoints bem definidos e padronizados
- Métodos HTTP apropriados (GET, POST, PUT, DELETE)
- Status codes semânticos

### 3. **Stateless Authentication**
- JWT tokens para autenticação
- Sem sessões no servidor
- Tokens com expiração configurável

### 4. **Async/Await Pattern**
- Operações assíncronas no backend
- Melhor performance e escalabilidade
- Suporte nativo do FastAPI

## Estrutura de Diretórios

### Backend
```
backend/security/
├── app/
│   ├── database/
│   │   ├── setup.py          # Configuração do banco
│   │   └── homepage/
│   │       └── models_home.py # Modelos de dados
│   ├── route/
│   │   ├── route.py          # Rotas de autenticação
│   │   └── homepage/
│   │       └── route_home.py # Rotas do marketplace
│   ├── services/
│   │   ├── crud.py           # Operações CRUD
│   │   ├── security.py       # JWT e segurança
│   │   └── execution.py       # Schemas Pydantic
│   └── utils/
│       └── logger.py         # Sistema de logs
├── main.py                   # Ponto de entrada
└── requirements.txt          # Dependências
```

### Frontend
```
front/app/
├── src/
│   ├── components/
│   │   ├── auth/             # Componentes de autenticação
│   │   ├── olxique/          # Componentes do marketplace
│   │   ├── ui/               # Componentes reutilizáveis
│   │   └── ...               # Outros módulos
│   ├── App.jsx               # Componente principal
│   ├── HomePage.jsx          # Página inicial
│   └── main.jsx              # Ponto de entrada
├── public/                   # Assets estáticos
├── package.json              # Dependências
└── vite.config.js           # Configuração do Vite
```

## Fluxo de Dados

### 1. **Autenticação**
```
Usuário → Frontend → Backend → Database
   ↓         ↓         ↓         ↓
Login → JWT Token → Validação → User Data
```

### 2. **Operações CRUD**
```
Frontend → API Request → FastAPI → SQLAlchemy → PostgreSQL
   ↓           ↓           ↓          ↓           ↓
UI Update ← JSON Response ← Business Logic ← ORM ← Database
```

## Segurança

### 1. **Autenticação JWT**
- Tokens com expiração configurável
- Refresh tokens para renovação
- Validação em todas as rotas protegidas

### 2. **Autorização por Roles**
- Diferentes tipos de usuário (morador, síndico, admin)
- Controle de acesso baseado em permissões
- Middleware de autenticação

### 3. **Validação de Dados**
- Schemas Pydantic para validação
- Sanitização de inputs
- Validação de tipos e formatos

## Performance e Escalabilidade

### 1. **Async Operations**
- Operações assíncronas no backend
- Conexões de banco não-bloqueantes
- Melhor utilização de recursos

### 2. **Database Optimization**
- Índices em campos frequentemente consultados
- Relacionamentos otimizados
- Queries eficientes

### 3. **Frontend Optimization**
- Code splitting com Vite
- Lazy loading de componentes
- Otimização de assets

## Monitoramento e Logs

### 1. **Sistema de Logs**
- Logs estruturados
- Diferentes níveis (INFO, ERROR, DEBUG)
- Rastreamento de operações

### 2. **Error Handling**
- Tratamento centralizado de erros
- Mensagens de erro padronizadas
- Logs de exceções

## Considerações de Deploy

### 1. **Ambiente de Desenvolvimento**
- Hot reload no frontend
- Auto-reload no backend
- Banco de dados local

### 2. **Ambiente de Produção**
- Build otimizado do frontend
- Servidor de produção (Uvicorn)
- Banco de dados em nuvem
- Variáveis de ambiente para configuração

## Próximos Passos

1. **Implementação de Testes**
   - Testes unitários
   - Testes de integração
   - Testes E2E

2. **CI/CD Pipeline**
   - Deploy automatizado
   - Testes automatizados
   - Monitoramento contínuo

3. **Documentação da API**
   - Swagger/OpenAPI
   - Exemplos de uso
   - Guias de integração
