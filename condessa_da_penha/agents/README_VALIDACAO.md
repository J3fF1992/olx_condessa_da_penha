# ⚡ VALIDAÇÃO RÁPIDA - 3 PASSOS

## 🎯 Para rodar o projeto AGORA:

---

## ✅ PASSO 1: Setup do Banco (Apenas 1 vez)

```bash
# Iniciar PostgreSQL
wsl sudo service postgresql start

# Criar banco
wsl psql -U postgres -c "CREATE DATABASE condessa_da_penha;"

# Executar migrations
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security
wsl bash setup_database.sh
```

**OU manualmente:**
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security/migrations
wsl psql -U postgres -d condessa_da_penha -f 001_add_olxique_improvements.sql
wsl psql -U postgres -d condessa_da_penha -f 002_create_wefood_tables.sql
wsl psql -U postgres -d condessa_da_penha -f 003_seed_wefood_data.sql
wsl psql -U postgres -d condessa_da_penha -f 004_create_xuittwer_tables.sql
wsl psql -U postgres -d condessa_da_penha -f 005_create_reclameali_tables.sql
wsl psql -U postgres -d condessa_da_penha -f 006_create_informe_tables.sql
```

---

## ✅ PASSO 2: Criar .env (Apenas 1 vez)

Criar arquivo: `backend/security/.env`

```env
DATABASE_URL=postgresql+asyncpg://postgres:SUA_SENHA@localhost:5432/condessa_da_penha
SECRET_KEY=mude-isto-em-producao-chave-secreta
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080
```

**⚠️ IMPORTANTE:** Substitua `SUA_SENHA` pela senha do seu PostgreSQL!

---

## ✅ PASSO 3: Rodar o Projeto

### 🐍 Terminal 1 - Backend
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security
wsl python3 -m uvicorn main:app --reload --port 3003
```

### 🎨 Terminal 2 - Frontend  
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app
wsl npm run dev
```

---

## ✅ VALIDAR

### Testar Backend
```bash
wsl curl http://localhost:3003/health
```

Deve retornar: `{"status":"healthy","version":"5.0.0"}`

### Testar Frontend
Abrir: `http://localhost:5173`

### Login
- Email: `admin@condessa.com`
- Senha: `admin123`

---

## 🎯 **TESTAR FUNCIONALIDADES**

1. ✅ Login → `/login`
2. ✅ OLXique → `/OLXique` → Criar anúncio
3. ✅ WeFood → `/WeFood` → Ver restaurantes
4. ✅ Carrinho → Adicionar item
5. ✅ Favoritos → Favoritar produto

---

## 🐛 **SE DER ERRO**

### Backend não inicia?
1. Verificar PostgreSQL: `wsl sudo service postgresql status`
2. Verificar .env existe e está correto
3. Instalar dependências: `wsl pip3 install -r requirements.txt`

### Frontend não carrega?
1. Instalar node_modules: `wsl npm install`
2. Verificar porta 5173 livre

### Banco de dados?
1. Ver se banco existe: `wsl psql -U postgres -l | grep condessa`
2. Executar migrations novamente

---

## 📊 **ARQUIVOS IMPORTANTES**

- `GUIA_INSTALACAO_COMPLETO.md` → Setup detalhado
- `VALIDACAO_PROJETO.md` → Checklist completo
- `PROJETO_STATUS_FINAL.md` → Este arquivo
- `COMANDOS_RAPIDOS.md` → Comandos úteis

---

## 🎉 **PRONTO!**

Com backend e frontend rodando:
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:3003  
- **Docs:** http://localhost:3003/docs

**Todos os 5 módulos estão funcionais!** 🚀

---

**Login:** admin@condessa.com / admin123  
**Status:** ✅ Pronto para testar!

