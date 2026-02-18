# 🚀 GUIA DE INSTALAÇÃO - Condessa da Penha

## Passo a Passo para Rodar o Projeto

---

## 📋 Pré-requisitos

- Python 3.10+
- Node.js 18+
- PostgreSQL 14+
- WSL/Linux ou Windows

---

## 🗄️ PASSO 1: Configurar Banco de Dados

### 1.1. Criar o Banco
```bash
# No PostgreSQL
createdb condessa_da_penha

# Ou via psql
psql -U postgres
CREATE DATABASE condessa_da_penha;
\q
```

### 1.2. Executar Migrations (NA ORDEM!)
```bash
cd backend/security/migrations

# Migration 1: OLXique melhorias
psql -U postgres -d condessa_da_penha < 001_add_olxique_improvements.sql

# Migration 2: WeFood tabelas
psql -U postgres -d condessa_da_penha < 002_create_wefood_tables.sql

# Migration 3: WeFood dados
psql -U postgres -d condessa_da_penha < 003_seed_wefood_data.sql

# Migration 4: Xuittwer
psql -U postgres -d condessa_da_penha < 004_create_xuittwer_tables.sql

# Migration 5: ReclameAli
psql -U postgres -d condessa_da_penha < 005_create_reclameali_tables.sql

# Migration 6: Informe
psql -U postgres -d condessa_da_penha < 006_create_informe_tables.sql
```

**OU tudo de uma vez:**
```bash
cd backend/security
cat migrations/*.sql | psql -U postgres -d condessa_da_penha
```

---

## 🐍 PASSO 2: Configurar Backend

### 2.1. Criar arquivo .env
```bash
cd backend/security
cp .env.example .env  # Se não existir, crie manualmente
```

### 2.2. Editar .env (OBRIGATÓRIO!)
```env
DATABASE_URL=postgresql+asyncpg://postgres:SUA_SENHA@localhost:5432/condessa_da_penha
SECRET_KEY=gere_uma_chave_secreta_aqui
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080
```

**Gerar SECRET_KEY:**
```bash
python3 -c "import secrets; print(secrets.token_urlsafe(32))"
```

### 2.3. Instalar Dependências
```bash
cd backend/security

# Criar ambiente virtual (recomendado)
python3 -m venv venv
source venv/bin/activate  # No Windows: venv\Scripts\activate

# Instalar
pip install -r requirements.txt
```

### 2.4. Rodar Backend
```bash
cd backend/security
python3 -m uvicorn main:app --reload --port 3003
```

**Deve ver:**
```
🚀 Iniciando a aplicação Condessa da Penha...
✅ Tabelas criadas com sucesso!
✅ Admin criado/verificado!
✅ WeFood routes loaded
INFO:     Application startup complete.
INFO:     Uvicorn running on http://127.0.0.1:3003
```

---

## 🎨 PASSO 3: Configurar Frontend

### 3.1. Instalar Dependências
```bash
cd front/app
npm install
```

### 3.2. Rodar Frontend
```bash
npm run dev
```

**Deve ver:**
```
VITE v5.x ready in XXX ms
➜  Local:   http://localhost:5173/
```

---

## ✅ PASSO 4: Validar Instalação

### 4.1. Testar Backend
```bash
# Health Check
curl http://localhost:3003/health

# Deve retornar:
# {"status":"healthy","version":"5.0.0"}

# Ver todos os módulos
curl http://localhost:3003/

# Deve retornar info dos 5 módulos
```

### 4.2. Testar Frontend
Abrir no navegador: `http://localhost:5173`

Deve ver a página inicial com links para:
- OLXique
- WeFood
- Xuittwer
- ReclameAli
- Informe

---

## 🔧 TROUBLESHOOTING

### Erro: "connection refused" no backend
```bash
# Verificar se PostgreSQL está rodando
sudo service postgresql status

# Iniciar PostgreSQL
sudo service postgresql start
```

### Erro: "database does not exist"
```bash
# Criar o banco
createdb condessa_da_penha
```

### Erro: "ModuleNotFoundError"
```bash
# Reinstalar dependências
pip install -r requirements.txt
```

### Erro: CORS no frontend
- Verificar se backend está rodando na porta 3003
- Verificar se frontend está na porta 5173
- CORS já está configurado no main.py

### Erro: "command not found: uvicorn"
```bash
# Ativar ambiente virtual
source venv/bin/activate

# Ou instalar globalmente
pip install uvicorn
```

---

## 📚 ENDPOINTS PARA TESTAR

### OLXique
- GET `http://localhost:3003/olxique/items` - Listar produtos
- POST `http://localhost:3003/olxique/items` - Criar produto (requer auth)

### WeFood
- GET `http://localhost:3003/wefood/restaurants` - Listar restaurantes
- GET `http://localhost:3003/wefood/restaurants/1/menu` - Ver cardápio

### Health
- GET `http://localhost:3003/health` - Status da API
- GET `http://localhost:3003/docs` - Documentação Swagger

---

## 🎯 USUÁRIO PADRÃO

**Admin criado automaticamente:**
- Email: `admin@condessa.com`
- Senha: `admin123`

**Para criar novos usuários:**
- POST `/auth/register`
- Ou usar a interface web

---

## 🌐 ACESSAR O PROJETO

### Frontend
```
http://localhost:5173
```

### Backend API
```
http://localhost:3003
```

### Documentação API (Swagger)
```
http://localhost:3003/docs
```

### Redoc
```
http://localhost:3003/redoc
```

---

## 📝 PRÓXIMOS PASSOS

1. ✅ Configurar banco
2. ✅ Rodar migrations
3. ✅ Criar .env
4. ✅ Instalar dependências
5. ✅ Rodar backend
6. ✅ Rodar frontend
7. ✅ Testar endpoints
8. ✅ Fazer login
9. ✅ Testar funcionalidades
10. ✅ Celebrar! 🎉

---

## 🐛 LOGS

### Ver logs do backend
```bash
tail -f backend/security/app.log
```

### Ver logs no console
- Backend mostra logs em tempo real
- Frontend mostra no navegador (F12 → Console)

---

## 🔐 SEGURANÇA EM PRODUÇÃO

Antes de fazer deploy em produção:

1. **Mudar SECRET_KEY** - Gerar uma nova chave segura
2. **Mudar senha do admin** - Trocar a senha padrão
3. **Configurar HTTPS** - Usar certificado SSL
4. **Configurar CORS** - Apenas domínios autorizados
5. **Backup do banco** - Configurar backups automáticos
6. **Variáveis de ambiente** - Usar vault/secrets manager
7. **Rate limiting** - Configurar limites de requisições
8. **Monitoring** - Adicionar Sentry ou similar

---

## 📞 SUPORTE

Se tiver problemas:
1. Verificar logs do backend/frontend
2. Verificar se banco está rodando
3. Verificar se portas 3003 e 5173 estão livres
4. Consultar documentação
5. Verificar migrations foram executadas

---

**Última atualização:** 24/10/2025  
**Versão do guia:** 1.0

