# ⚡ RODAR O PROJETO AGORA - 4 PASSOS

---

## ✅ **PASSO 1: Setup do Banco de Dados**

```bash
# 1.1 - Iniciar PostgreSQL
wsl sudo service postgresql start

# 1.2 - Criar banco
wsl psql -U postgres -c "CREATE DATABASE condessa_da_penha;"

# 1.3 - Executar migrations automaticamente
wsl bash ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security/setup_database.sh
```

**OU executar manualmente:**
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

## ✅ **PASSO 2: Criar arquivo .env**

**Localização:** `condessa_da_penha/backend/security/.env`

**Conteúdo:**
```env
DATABASE_URL=postgresql+asyncpg://postgres:SUA_SENHA_AQUI@localhost:5432/condessa_da_penha
SECRET_KEY=mude-esta-chave-em-producao-123456
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080
```

**⚠️ IMPORTANTE:** Substitua `SUA_SENHA_AQUI` pela senha do seu PostgreSQL!

---

## ✅ **PASSO 3: Rodar o Backend**

```bash
# Instalar dependências (primeira vez)
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security && pip3 install -r requirements.txt"

# Rodar backend
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security && python3 -m uvicorn main:app --reload --port 3003"
```

**Deve aparecer:**
```
🚀 Iniciando a aplicação Condessa da Penha...
✅ Tabelas criadas com sucesso!
✅ Admin criado/verificado!
✅ WeFood routes loaded
INFO:     Uvicorn running on http://127.0.0.1:3003
```

**Deixe rodando e abra um NOVO TERMINAL para o próximo passo.**

---

## ✅ **PASSO 4: Rodar o Frontend**

```bash
# Instalar dependências (primeira vez)
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app && npm install"

# Rodar frontend
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app && npm run dev"
```

**Deve aparecer:**
```
➜  Local:   http://localhost:5173/
```

---

## 🎯 **TESTAR**

### Frontend
Abrir navegador: **http://localhost:5173**

### Backend
Abrir navegador: **http://localhost:3003/docs**

### Fazer Login
- Email: `admin@condessa.com`
- Senha: `admin123`

### Testar OLXique
1. Ir para `/OLXique`
2. Clicar "Anunciar"
3. Upload de foto
4. Criar anúncio
5. ✅ Funciona!

### Testar WeFood
1. Ir para `/WeFood`
2. Ver 6 restaurantes
3. Clicar em um
4. Ver cardápio
5. ✅ Funciona!

---

## 🐛 **SE DER ERRO**

### Backend não inicia
```bash
# Verificar PostgreSQL
wsl sudo service postgresql status

# Criar banco se não existe
wsl psql -U postgres -c "CREATE DATABASE condessa_da_penha;"

# Verificar .env existe
ls ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security/.env
```

### Frontend não carrega
```bash
# Reinstalar
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app && rm -rf node_modules && npm install"
```

---

## ✅ **ARQUIVOS PRINCIPAIS ATUALIZADOS**

Backend:
  ✅ main.py (CORS + rotas)
  ✅ models_home.py (novos campos)
  ✅ items.py (9 endpoints)
  ✅ schemas.py (atualizados)
  ✅ 6 migrations SQL
  ✅ 2 routes WeFood

Frontend:
  ✅ App.jsx (12 rotas)
  ✅ main.jsx (CartProvider)
  ✅ 10 páginas novas
  ✅ 11 componentes novos
  ✅ 1 context novo

Docs:
  ✅ 15 guias criados
  ✅ Checklist 100%

---

## 🎊 **TUDO PRONTO!**

Status: ✅ Todas as atualizações aplicadas
Próximo: Validar e testar funcionalidades

Consulte:
- README_VALIDACAO.md (validação rápida)
- GUIA_INSTALACAO_COMPLETO.md (setup detalhado)
- LISTA_ARQUIVOS_CRIADOS.md (lista completa)

🚀 Boa validação!

