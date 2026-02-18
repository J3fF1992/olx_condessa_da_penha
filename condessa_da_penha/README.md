# � Condessa da Penha - Plataforma de Serviços Comunitários

[![React](https://img.shields.io/badge/React-18.2.0-61dafb?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-4.4.0-646cff?logo=vite)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.3.0-06b6d4?logo=tailwindcss)](https://tailwindcss.com)
[![FastAPI](https://img.shields.io/badge/FastAPI-latest-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![License](https://img.shields.io/badge/License-MIT-blue)

Plataforma digital completa para facilitar a vida dos moradores do condomínio Condessa da Penha através de serviços integrados.

## 📋 Sumário

- [Visão Geral](#visão-geral)
- [Stack Tecnológico](#stack-tecnológico)
- [Pré-requisitos](#pré-requisitos)
- [Instalação Rápida](#instalação-rápida)
- [Como Rodar](#como-rodar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Funcionalidades](#funcionalidades)
- [Documentação Técnica](#documentação-técnica)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)

---

## 🎯 Visão Geral

**Condessa da Penha** é uma plataforma multifuncional que oferece:

- **🔐 Autenticação e Autorização** — Login seguro com JWT
- **👥 Perfil de Usuários** — Gestão de dados e imagens de perfil
- **🛍️ OLXique** — Marketplace para venda de itens entre moradores
- **🍕 WeFood** — Sistema de delivery de restaurantes
- **📱 Homepage** — Portal com itens em destaque e recentes

---

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (Next.js)                       │
│                   Port 3000 / 5173                            │
└──────────────────────────┬──────────────────────────────────┘
                          │ HTTP/WebSocket
                          │
┌──────────────────────────▼──────────────────────────────────┐
│           FastAPI Backend (Python)                           │
│                   Port 3033                                  │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Middleware & Security                      │  │
│  │  - CORS Restrito  │  Rate Limiting  │ Error Handler │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Rotas da API                            │  │
│  │  /auth      /users     /olxique                      │  │
│  │  /wefood    /health    /                             │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │          Serviços & Lógica de Negócio               │  │
│  │  - JWT   │  CRUD   │  Upload   │  Validações        │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Camada de Dados (ORM)                        │  │
│  │        SQLAlchemy + AsyncIO                         │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────┬──────────────────────────────────┘
                          │
                ┌─────────▼──────────┐
                │   PostgreSQL       │
                │   localhost:5432   │
                └────────────────────┘
```

---

## 🛠️ Tecnologias

### Backend
| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| **FastAPI** | 0.115.8 | Framework web moderno e rápido |
| **Python** | 3.12+ | Linguagem de programação |
| **SQLAlchemy** | 2.0.38 | ORM assíncrono |
| **PostgreSQL** | 13+ | Banco de dados relacional |
| **Pydantic** | 2.10.6 | Validação de dados |
| **Uvicorn** | 0.34.0 | Servidor ASGI |
| **python-jose** | 3.3.0 | JWT tokens |
| **passlib/bcrypt** | 1.7.4/4.3.0 | Hash de senhas |
| **slowapi** | 0.1.9 | Rate limiting |

### Frontend
| Tecnologia | Propósito |
|-----------|----------|
| **Next.js** | Framework React |
| **TypeScript** | Tipagem estática |
| **Tailwind CSS** | Estilização |
| **Axios** | HTTP Client |

---

## 📦 Instalação

### Pré-requisitos
- Python 3.12+
- PostgreSQL 13+
- Node.js 18+ (para frontend)
- Git

### Backend

```bash
# 1. Clonar repositório
git clone <repo-url>
cd condessa_da_penha/backend/security

# 2. Criar virtual environment
python3 -m venv env
source env/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate  # Windows

# 3. Instalar dependências
pip install -r requirements.txt

# 4. Configurar variáveis de ambiente
cp .env.example .env
# Editar .env com suas configurações
```

### Frontend

```bash
cd condessa_da_penha/front

# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env.local

# 3. Rodar em desenvolvimento
npm run dev
```

---

## ⚙️ Configuração

### Variáveis de Ambiente (Backend)

Crie/edite o arquivo `.env` na pasta `backend/security/`:

```env
# Database
DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/condessa_db

# Server
HOST=127.0.0.1
PORT=3033

# Security (OBRIGATÓRIO - não use defaults!)
SECRET_KEY=sua-chave-secreta-muito-segura-aqui
ADMIN_PASSWORD=senha-admin-segura-aqui

# CORS
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173
CORS_CREDENTIALS=true
CORS_METHODS=GET,POST,PUT,PATCH,DELETE,OPTIONS
CORS_HEADERS=Authorization,Content-Type,Accept,Origin

# Logging
SQL_ECHO=false
LOG_LEVEL=INFO
LOG_FORMAT=json

# Rate Limiting
RATE_LIMIT_LOGIN=5/minute
RATE_LIMIT_REGISTER=3/minute

# JWT
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Admin Inicial
ADMIN_EMAIL=admin@condominio.com
ADMIN_PASSWORD=senha-segura
```

---

## 📂 Estrutura do Projeto

### Backend

```
backend/security/
├── app/
│   ├── core/
│   │   ├── config.py           # Configurações centralizadas
│   │   ├── errors.py           # Exceções customizadas
│   │   ├── rate_limit.py       # Rate limiting
│   │   └── __init__.py
│   │
│   ├── database/
│   │   ├── setup.py            # Conexão SQLAlchemy
│   │   ├── models/             # Modelos ORM
│   │   │   ├── homepage/
│   │   │   ├── protected/
│   │   │   └── wefood/
│   │   ├── schemas/            # Schemas Pydantic
│   │   └── __init__.py
│   │
│   ├── route/
│   │   ├── route.py            # Auth routes (/auth)
│   │   ├── examples.py         # Exemplos de uso
│   │   ├── homepage/
│   │   │   ├── users.py        # User routes (/users)
│   │   │   ├── route_home.py   # Homepage routes
│   │   │   └── olxique/
│   │   │       └── items.py    # OLXique routes (/olxique)
│   │   ├── protected/          # Rotas legadas
│   │   ├── wefood/
│   │   │   ├── restaurants.py  # Restaurants (/wefood)
│   │   │   └── orders.py       # Orders (/wefood)
│   │   └── __init__.py
│   │
│   ├── services/
│   │   ├── security.py         # JWT e autenticação
│   │   ├── execution.py        # Middleware e modelos
│   │   ├── crud.py             # Operações CRUD
│   │   └── guards.py           # Validadores de autorização
│   │
│   ├── utils/
│   │   ├── logger.py           # Logging estruturado
│   │   └── __init__.py
│   │
│   └── __init__.py
│
├── main.py                      # Entrada principal da aplicação
├── test_app.py                  # Testes básicos
├── requirements.txt             # Dependências
├── requirements-dev.txt         # Dev dependencies
├── requirements-minimal.txt     # Produção - mínimo
├── .env                         # Variáveis de ambiente
├── .env.example                 # Exemplo de .env
├── .gitignore
└── README.md                    # Este arquivo
```

### Frontend

```
front/
├── app/
│   ├── page.tsx                # Home page
│   ├── layout.tsx              # Layout principal
│   ├── (auth)/                 # Páginas de autenticação
│   │   ├── login/
│   │   └── register/
│   ├── (modules)/              # Módulos do sistema
│   │   ├── olxique/            # Marketplace
│   │   ├── wefood/             # Delivery
│   │   └── profile/            # Perfil de usuário
│   └── api/                    # Rota de API (opcional)
│
├── components/                 # Componentes React reutilizáveis
├── lib/                        # Utilitários e APIs
│   ├── api.ts                  # Cliente HTTP Axios
│   └── auth.ts                 # Funções de autenticação
│
├── styles/                     # Estilos globais
├── public/                     # Arquivos estáticos
├── .env.example
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🚀 Como Rodar

### Ambiente de Desenvolvimento

#### Backend

```bash
cd backend/security
source env/bin/activate
python -m uvicorn main:app --reload --host 0.0.0.0 --port 3033
```

A API estará disponível em: **http://localhost:3033**
Documentação automática: **http://localhost:3033/docs** (Swagger UI)

#### Frontend

```bash
cd front
npm run dev
```

A aplicação estará disponível em: **http://localhost:3000** ou **http://localhost:5173**

### Ambiente de Produção

#### Backend

```bash
cd backend/security
pip install -r requirements-minimal.txt
uvicorn main:app --host 0.0.0.0 --port 3033 --workers 4
```

#### Frontend

```bash
cd front
npm run build
npm run start
```

---

## 🔒 Segurança

### Implementações Principais

✅ **Autenticação JWT** — Tokens seguros com expiração configurável
✅ **Hash de Senhas** — bcrypt com PBKDF2
✅ **Rate Limiting** — Proteção contra brute force (5/min login, 3/min register)
✅ **CORS Restrito** — Apenas origens permitidas
✅ **Validação de Entrada** — Pydantic schemas
✅ **SQL Injection Prevention** — Prepared statements (SQLAlchemy ORM)
✅ **Logging de Segurança** — Eventos críticos são logados em JSON
✅ **Variáveis de Ambiente** — Secrets não em código
✅ **Error Handling** — Respostas padronizadas sem exposição de detalhes

### Boas Práticas

1. **Secrets em Produção**
   - Use serviços como AWS Secrets Manager, HashiCorp Vault
   - Nunca comita `.env` com valores reais
   - Altere `SECRET_KEY` e `ADMIN_PASSWORD`

2. **HTTPS em Produção**
   - Configure SSL/TLS em nginx/Apache
   - Adicione headers de segurança (HSTS, CSP, etc)

3. **Banco de Dados**
   - Backups automáticos
   - Monitoramento de lento queries
   - Índices em colunas frequentemente consultadas

---

## 📚 Documentação Completa de Endpoints

Veja o arquivo [ENDPOINTS.md](./ENDPOINTS.md) para documentação detalhada de todos os endpoints.

**Resumo rápido:**

| Módulo | Endpoints | Descrição |
|--------|-----------|-----------|
| **Auth** | `/auth/login`, `/auth/register`, `/auth/protected` | Autenticação e registro |
| **Users** | `/users/me`, `/users/{id}`, `/users/me/foto-perfil` | Gerenciamento de perfil |
| **OLXique** | `/olxique/items/...` | Marketplace com itens |
| **WeFood** | `/wefood/restaurants`, `/wefood/orders` | Delivery de alimentos |
| **Health** | `/health`, `/` | Status da API |

---

## 🧪 Testes

### Backend

```bash
cd backend/security
source env/bin/activate
python test_app.py
```

### Frontend

```bash
cd front
npm test
```

---

## 📖 Documentação Adicional

- [Endpoints.md](./ENDPOINTS.md) — Documentação completa de todos os endpoints
- [Segurança](./agents/AUTENTICACAO_BEARER_TOKEN.md) — Guia de autenticação
- [Arquitetura](./docs/arquitetura.md) — Análise arquitetural
- [API](./docs/api.md) — Especificações técnicas

---

## 🤝 Contribuindo

1. Crie uma branch: `git checkout -b feature/minha-feature`
2. Commit suas mudanças: `git commit -m 'Add minha feature'`
3. Push para a branch: `git push origin feature/minha-feature`
4. Abra um Pull Request

---

## 📝 Licença

---

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no GitHub
- Entre em contato com a equipe de desenvolvimento

---

## 🎯 Roadmap

- [ ] Módulo Xuittwer (Rede Social)
- [ ] Módulo ReclameAli (Reclamações)
- [ ] Módulo Informe (Newsletter)
- [ ] Dashboard Admin
- [ ] Integração com Payment Gateway
- [ ] Notificações Push
- [ ] Sistema de Chat em Tempo Real

---

**Última atualização:** 17 de fevereiro de 2026
**Versão:** 5.0.0
