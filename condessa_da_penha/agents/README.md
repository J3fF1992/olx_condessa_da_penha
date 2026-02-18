<<<<<<< HEAD
# 🏢 Condessa da Penha - Ecossistema Digital para Condomínios

<div align="center">

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115.8-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-latest-blue)
![License](https://img.shields.io/badge/license-MIT-green)

**Plataforma completa e moderna para gestão e comunicação em condomínios**

[Documentação](./docs/) · [API Endpoints](./docs/api-endpoints-completos.md) · [Checklist](./DEVELOPMENT_CHECKLIST.md)

</div>

---

## 📋 Sobre o Projeto

O **Condessa da Penha** é um ecossistema digital completo desenvolvido para moradores de condomínio, oferecendo uma plataforma integrada com múltiplos serviços inspirados em aplicativos populares, adaptados para o contexto condominial.

### 🎯 Módulos Principais

| Módulo | Inspiração | Descrição | Status |
|--------|-----------|-----------|--------|
| 🍔 **WeFood** | iFood | Sistema de delivery e acompanhamento de pedidos | 🔴 Planejado |
| 🐦 **Xuittwer** | Twitter/X | Rede social para comunicação entre moradores | 🔴 Planejado |
| 📢 **ReclameAli** | Reclame Aqui | Ouvidoria para reclamações e sugestões | 🔴 Planejado |
| 🛒 **OLXique** | OLX | Marketplace para compra/venda entre moradores | 🟡 Em Desenvolvimento |
| 📰 **Informe** | Portal de Notícias | Comunicados oficiais da administração | 🔴 Planejado |

---

## 🚀 Tecnologias

### Backend
- **FastAPI 0.115.8** - Framework web moderno e rápido
- **PostgreSQL** - Banco de dados relacional
- **SQLAlchemy 2.0.38** - ORM assíncrono
- **JWT** - Autenticação stateless
- **Uvicorn** - Servidor ASGI
- **Pydantic** - Validação de dados

### Frontend
- **React 18.2.0** - Biblioteca JavaScript para interfaces
- **Vite 4.4.0** - Build tool e servidor de desenvolvimento
- **Tailwind CSS 3.3.0** - Framework CSS utilitário
- **React Router DOM 7.6.3** - Roteamento client-side
- **Axios 1.11.0** - Cliente HTTP
- **Chakra UI 3.25.0** - Biblioteca de componentes
- **Lucide React 0.541.0** - Ícones modernos

---

## 📁 Estrutura do Projeto

```
condessa_da_penha/
├── backend/                    # API FastAPI
│   └── security/
│       ├── app/
│       │   ├── database/      # Configuração do banco
│       │   ├── route/         # Rotas da API
│       │   ├── services/      # Lógica de negócio
│       │   └── utils/         # Utilitários
│       ├── main.py            # Ponto de entrada
│       └── requirements.txt   # Dependências Python
│
├── front/                     # Aplicação React
│   └── app/
│       ├── src/
│       │   ├── components/    # Componentes React
│       │   ├── App.jsx        # Componente principal
│       │   └── main.jsx       # Ponto de entrada
│       ├── public/            # Assets estáticos
│       ├── package.json       # Dependências Node
│       └── vite.config.js     # Configuração Vite
│
├── docs/                      # 📚 Documentação completa
│   ├── README.md              # Visão geral
│   ├── arquitetura.md         # Arquitetura do sistema
│   ├── api.md                 # Documentação API básica
│   ├── backend.md             # Documentação backend
│   ├── frontend.md            # Documentação frontend
│   ├── especificacoes-paginas.md      # ⭐ Specs completas das páginas
│   └── api-endpoints-completos.md     # ⭐ Todos os endpoints
│
├── DEVELOPMENT_CHECKLIST.md  # ✅ Checklist de desenvolvimento
└── README.md                  # Este arquivo
```

---

## 🏃 Como Executar

### Pré-requisitos
- Python 3.9+
- Node.js 16+
- PostgreSQL 14+

### Backend

```bash
# Navegar até o diretório do backend
cd condessa_da_penha/backend/security

# Criar ambiente virtual
python -m venv venv

# Ativar ambiente virtual
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Instalar dependências
pip install -r requirements.txt

# Configurar variáveis de ambiente
# Criar arquivo .env com:
# DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/condessa
# SECRET_KEY=sua-chave-secreta-aqui
# ALGORITHM=HS256
# ACCESS_TOKEN_EXPIRE_MINUTES=30

# Executar servidor
python main.py
```

O backend estará disponível em: `http://localhost:3003`

### Frontend

```bash
# Navegar até o diretório do frontend
cd condessa_da_penha/front/app

# Instalar dependências
npm install

# Executar servidor de desenvolvimento
npm run dev
```

O frontend estará disponível em: `http://localhost:3000`

---

## 📚 Documentação

A documentação completa está organizada em:

### Para Desenvolvedores

- **[Development Checklist](./DEVELOPMENT_CHECKLIST.md)** ⭐ - Checklist completo de desenvolvimento com progresso
- **[Especificações de Páginas](./docs/especificacoes-paginas.md)** ⭐ - Especificações detalhadas de todas as páginas
- **[API Endpoints Completos](./docs/api-endpoints-completos.md)** ⭐ - Todos os endpoints necessários

### Documentação Técnica

- **[Arquitetura](./docs/arquitetura.md)** - Visão geral da arquitetura do sistema
- **[Backend](./docs/backend.md)** - Documentação do backend (FastAPI)
- **[Frontend](./docs/frontend.md)** - Documentação do frontend (React)
- **[API](./docs/api.md)** - Documentação básica da API

---

## 🎯 Funcionalidades Implementadas

### ✅ Completo
- [x] Sistema de autenticação (login/registro)
- [x] JWT tokens
- [x] Estrutura base backend (FastAPI)
- [x] Estrutura base frontend (React)
- [x] Roteamento (React Router)
- [x] Integração frontend-backend

### 🟡 Em Desenvolvimento
- [ ] OLXique - Marketplace (30% completo)
  - [x] Listagem de produtos
  - [x] CRUD básico
  - [ ] Upload múltiplas imagens
  - [ ] Sistema de favoritos
  - [ ] Página de detalhes completa

### 🔴 Planejado
- [ ] WeFood - Sistema de delivery
- [ ] Xuittwer - Rede social
- [ ] ReclameAli - Ouvidoria
- [ ] Informe - Portal de comunicados
- [ ] Sistema de notificações global
- [ ] Busca global
- [ ] Testes automatizados
- [ ] CI/CD

---

## 🗓️ Roadmap

### Sprint 1 (Semanas 1-2) - OLXique Completo
- Completar backend com múltiplas imagens
- Criar todas as páginas do marketplace
- Implementar sistema de favoritos
- Testes completos

### Sprint 2 (Semanas 3-4) - WeFood
- Backend completo (restaurantes, pedidos)
- Páginas de listagem e detalhes
- Sistema de acompanhamento de pedidos
- Testes

### Sprint 3 (Semanas 5-6) - Xuittwer
- Backend completo (posts, likes, follows)
- Feed principal e perfis
- Sistema de notificações
- Testes

### Sprint 4 (Semanas 7-8) - ReclameAli
- Backend completo (reclamações)
- Sistema de timeline
- Upload de fotos
- Testes

### Sprint 5 (Semanas 9-10) - Informe
- Backend completo (comunicados)
- Sistema de anexos
- Permissões admin/síndico
- Testes

### Sprint 6 (Semanas 11-12) - Integração Final
- Sistema global de notificações
- Busca global
- Polish UI/UX
- Deploy

---

## 🤝 Como Contribuir

1. Clone o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

### Convenções

- **Commits**: Use Conventional Commits (`feat:`, `fix:`, `docs:`, etc.)
- **Branches**: `feature/nome`, `bugfix/nome`, `hotfix/nome`
- **Code Style**: Siga PEP 8 (Python) e Airbnb (JavaScript)

---

## 👥 Equipe

- **Coordenador**: AI Assistant
- **Desenvolvedor Backend**: [ A definir ]
- **Desenvolvedor Frontend**: [ A definir ]

---

## 📊 Progresso Geral

```
███░░░░░░░ 15%

✅ Infraestrutura base
✅ Sistema de autenticação
✅ Documentação completa
🟡 OLXique (30%)
🔴 WeFood (0%)
🔴 Xuittwer (0%)
🔴 ReclameAli (0%)
🔴 Informe (0%)
```

---

## 📝 Notas Importantes

### Conceito do Projeto

Este projeto é uma **homenagem criativa** a serviços populares, adaptados para o contexto de condomínios:

- **WeFood** é inspirado no iFood, mas focado em delivery para moradores
- **Xuittwer** é inspirado no Twitter/X, mas para comunicação interna
- **ReclameAli** é inspirado no Reclame Aqui, mas para o condomínio
- **OLXique** é inspirado no OLX, mas para transações entre vizinhos
- **Informe** é um portal exclusivo de comunicados oficiais

### Segurança

- Todas as senhas são hasheadas com bcrypt
- JWT tokens com expiração configurável
- Validação de dados com Pydantic
- CORS configurado apropriadamente
- Proteção contra SQL Injection (SQLAlchemy)

---

## 📞 Contato

Para dúvidas sobre o projeto:
- **Email**: dev@condessadapenha.com
- **Documentação**: [/docs](./docs/)
- **Issues**: GitHub Issues

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">

**Feito com ❤️ para tornar a vida em condomínios mais conectada e eficiente**

⭐ Se este projeto foi útil, considere dar uma estrela!

[⬆ Voltar ao topo](#-condessa-da-penha---ecossistema-digital-para-condomínios)

</div>
=======
# condessa_da_penha_olx
>>>>>>> 79cdff7fc7ebd258b56645ac350c3d064b196d3e
