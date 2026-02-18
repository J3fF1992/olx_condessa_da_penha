# 🚀 START RÁPIDO - Condessa da Penha

## ⚡ Comandos para Rodar AGORA

---

## 🔥 OPÇÃO 1: Script Automático (Recomendado)

### Passo 1: Setup do Banco (APENAS UMA VEZ)
```bash
wsl bash ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security/setup_database.sh
```

### Passo 2: Configurar .env (APENAS UMA VEZ)
```bash
# No Windows, edite o arquivo:
# condessa_da_penha/backend/security/.env

# Adicione:
DATABASE_URL=postgresql+asyncpg://postgres:SUA_SENHA_POSTGRES@localhost:5432/condessa_da_penha
SECRET_KEY=sua-chave-secreta-aqui
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080
```

### Passo 3: Rodar Backend
```bash
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security && python3 -m uvicorn main:app --reload --port 3003"
```

### Passo 4: Rodar Frontend (NOVO TERMINAL)
```bash
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app && npm run dev"
```

---

## 🔥 OPÇÃO 2: Passo a Passo Manual

### Terminal 1: Backend
```bash
# 1. Navegar
wsl cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security

# 2. Instalar (primeira vez)
wsl pip3 install -r ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/requirements.txt

# 3. Rodar
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security && python3 -m uvicorn main:app --reload --port 3003"
```

### Terminal 2: Frontend
```bash
# 1. Navegar
wsl cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app

# 2. Instalar (primeira vez)
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app && npm install"

# 3. Rodar
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app && npm run dev"
```

---

## ✅ VALIDAÇÃO RÁPIDA

### Testar Backend (Terminal 3)
```bash
# Health check
wsl curl http://localhost:3003/health

# Ver módulos
wsl curl http://localhost:3003/

# Listar restaurantes
wsl curl http://localhost:3003/wefood/restaurants
```

### Testar Frontend
Abrir navegador: `http://localhost:5173`

---

## 🎯 TESTE RÁPIDO - 5 MINUTOS

1. ✅ Backend rodando → `http://localhost:3003/health`
2. ✅ Frontend rodando → `http://localhost:5173`
3. ✅ Login → Email: `admin@condessa.com` | Senha: `admin123`
4. ✅ OLXique → Criar anúncio com foto
5. ✅ WeFood → Ver restaurantes e cardápio

---

## 🐛 ERROS COMUNS

### "connection refused" no banco
```bash
wsl sudo service postgresql start
```

### "ModuleNotFoundError" no backend
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security
wsl pip3 install -r requirements.txt
```

### "Cannot find module" no frontend
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app
wsl bash -c "cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app && npm install"
```

### Porta 3003 já em uso
```bash
# Matar processo
wsl lsof -ti:3003 | xargs kill -9

# Ou usar outra porta
wsl python3 -m uvicorn main:app --reload --port 3004
```

---

## 📝 CHECKLIST FINAL

Antes de validar, certifique-se:

- [ ] PostgreSQL instalado e rodando
- [ ] Banco 'condessa_da_penha' criado
- [ ] Migrations executadas (6 arquivos)
- [ ] Arquivo .env criado e configurado
- [ ] Dependências Python instaladas
- [ ] Dependências Node instaladas
- [ ] Backend rodando (porta 3003)
- [ ] Frontend rodando (porta 5173)
- [ ] Health check retorna OK
- [ ] Login funciona

---

## 🎉 PRONTO!

Com backend e frontend rodando, acesse:

**Frontend:** http://localhost:5173  
**Backend API:** http://localhost:3003  
**Docs (Swagger):** http://localhost:3003/docs  

**Login Padrão:**
- Email: `admin@condessa.com`
- Senha: `admin123`

---

**Boa validação! 🚀**

