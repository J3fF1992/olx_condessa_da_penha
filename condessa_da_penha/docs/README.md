# Documentação - Ecossistema Condessa da Penha

## Visão Geral

O projeto **Condessa da Penha** é um ecossistema digital completo desenvolvido para moradores de condomínio, oferecendo uma plataforma integrada com múltiplos serviços e funcionalidades.

## Estrutura da Documentação

- [Arquitetura Geral](./arquitetura.md) - Visão geral da arquitetura do sistema
- [Backend](./backend.md) - Documentação da API e serviços backend
- [Frontend](./frontend.md) - Documentação da aplicação React
- [API](./api.md) - Documentação detalhada dos endpoints da API

## Funcionalidades Principais

### 🏠 **WeFood**
Sistema de acompanhamento de pedidos de delivery

### 💬 **Xuittwer** 
Plataforma de comunicação entre moradores e administração

### 📝 **ReclameAli**
Sistema de registro e acompanhamento de reclamações e sugestões

### 🛒 **OLXique**
Marketplace interno para compra e venda de produtos entre moradores

### 📄 **Informe**
Portal de comunicados e documentos importantes do condomínio

### 🔐 **Sistema de Autenticação**
Controle de acesso com diferentes tipos de usuários (morador, síndico, admin)

## Tecnologias Utilizadas

### Backend
- **FastAPI** - Framework web moderno e rápido
- **PostgreSQL** - Banco de dados relacional
- **SQLAlchemy** - ORM para Python
- **JWT** - Autenticação e autorização
- **Uvicorn** - Servidor ASGI

### Frontend
- **React 18** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool e servidor de desenvolvimento
- **Tailwind CSS** - Framework CSS utilitário
- **React Router** - Roteamento client-side
- **Axios** - Cliente HTTP

## Estrutura do Projeto

```
condessa_da_penha/
├── backend/           # API FastAPI
│   └── security/     # Aplicação principal
├── front/            # Aplicação React
│   └── app/         # Código fonte do frontend
├── docs/            # Documentação
└── README.md        # Este arquivo
```

## Como Executar

### Backend
```bash
cd condessa_da_penha/backend/security
pip install -r requirements.txt
python main.py
```

### Frontend
```bash
cd condessa_da_penha/front/app
npm install
npm run dev
```

## Contato

Para dúvidas sobre a documentação ou o projeto, entre em contato com a equipe de desenvolvimento.
