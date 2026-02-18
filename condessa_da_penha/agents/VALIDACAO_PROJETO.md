# ✅ VALIDAÇÃO DO PROJETO - Condessa da Penha

## 🎯 Checklist de Validação Completa

---

## ⚙️ ETAPA 1: Preparação do Ambiente

### 1.1. Verificar PostgreSQL
```bash
# No WSL
wsl sudo service postgresql status

# Se não estiver rodando:
wsl sudo service postgresql start
```

### 1.2. Criar/Verificar Banco de Dados
```bash
# Conectar ao PostgreSQL
wsl psql -U postgres

# Dentro do psql:
CREATE DATABASE condessa_da_penha;
\l  # Listar bancos (verificar se foi criado)
\q  # Sair
```

### 1.3. Executar Migrations AUTOMATICAMENTE
```bash
# Usar o script criado
wsl bash ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security/setup_database.sh
```

**OU manualmente:**
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security/migrations

# Executar cada migration
wsl psql -U postgres -d condessa_da_penha < 001_add_olxique_improvements.sql
wsl psql -U postgres -d condessa_da_penha < 002_create_wefood_tables.sql
wsl psql -U postgres -d condessa_da_penha < 003_seed_wefood_data.sql
wsl psql -U postgres -d condessa_da_penha < 004_create_xuittwer_tables.sql
wsl psql -U postgres -d condessa_da_penha < 005_create_reclameali_tables.sql
wsl psql -U postgres -d condessa_da_penha < 006_create_informe_tables.sql
```

### 1.4. Configurar .env
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security

# Criar arquivo .env (copiar do exemplo abaixo)
cat > .env << 'EOF'
DATABASE_URL=postgresql+asyncpg://postgres:sua_senha@localhost:5432/condessa_da_penha
SECRET_KEY=super-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080
EOF

# Editar e colocar SUA senha do PostgreSQL
nano .env  # ou vim, ou code
```

---

## 🐍 ETAPA 2: Rodar o Backend

### 2.1. Instalar Dependências (se ainda não fez)
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security
wsl pip3 install -r requirements.txt
```

### 2.2. Rodar Backend
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/backend/security
wsl python3 -m uvicorn main:app --reload --port 3003
```

**Você DEVE ver:**
```
🚀 Iniciando a aplicação Condessa da Penha...
✅ Tabelas criadas com sucesso!
✅ Admin criado/verificado!
✅ WeFood routes loaded
INFO:     Uvicorn running on http://127.0.0.1:3003
INFO:     Application startup complete.
```

### 2.3. Testar Backend (NOVO TERMINAL)
```bash
# Health Check
wsl curl http://localhost:3003/health

# Deve retornar: {"status":"healthy","version":"5.0.0"}

# Ver módulos disponíveis
wsl curl http://localhost:3003/

# Ver documentação
# Abrir no navegador: http://localhost:3003/docs
```

---

## 🎨 ETAPA 3: Rodar o Frontend

### 3.1. Instalar Dependências (se ainda não fez)
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app
npm install
```

### 3.2. Rodar Frontend
```bash
cd ~/pessoal/front_condessa_da_penha/condessa_da_penha/front/app
npm run dev
```

**Você DEVE ver:**
```
VITE v5.x.x ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### 3.3. Acessar no Navegador
```
http://localhost:5173
```

---

## ✅ ETAPA 4: Validar Funcionalidades

### 4.1. Testar Autenticação
1. Abrir `http://localhost:5173`
2. Fazer Login com:
   - Email: `admin@condessa.com`
   - Senha: `admin123`
3. Deve redirecionar para home autenticado

### 4.2. Testar OLXique
1. Ir para `/OLXique`
2. ✅ Ver lista de produtos (pode estar vazia)
3. ✅ Clicar em "Criar Anúncio"
4. ✅ Upload de fotos (drag & drop)
5. ✅ Preencher formulário
6. ✅ Publicar anúncio
7. ✅ Ver detalhes do produto
8. ✅ Favoritar produto
9. ✅ Ver "Meus Anúncios"
10. ✅ Pausar/Ativar anúncio

### 4.3. Testar WeFood
1. Ir para `/WeFood`
2. ✅ Ver lista de 6 restaurantes
3. ✅ Filtrar por categoria (Hambúrguer, Pizza, etc)
4. ✅ Buscar restaurante
5. ✅ Clicar em um restaurante
6. ✅ Ver cardápio completo
7. ✅ Adicionar item ao carrinho
8. ✅ Ver carrinho lateral
9. ✅ Ajustar quantidade
10. ✅ Finalizar pedido

### 4.4. Testar Xuittwer (se implementado)
1. Ir para `/Xuittwer`
2. ✅ Ver feed de posts
3. ✅ Criar post
4. ✅ Curtir post
5. ✅ Comentar
6. ✅ Seguir usuário

### 4.5. Testar ReclameAli (se implementado)
1. Ir para `/ReclameAli`
2. ✅ Ver lista de reclamações
3. ✅ Criar nova reclamação
4. ✅ Upload de fotos
5. ✅ Ver detalhes

### 4.6. Testar Informe (se implementado)
1. Ir para `/Informe`
2. ✅ Ver comunicados
3. ✅ Ver detalhes de um comunicado
4. ✅ (Admin) Criar comunicado

---

## 🐛 TROUBLESHOOTING

### Backend não inicia
**Erro:** `ModuleNotFoundError`
```bash
# Solução:
cd backend/security
pip3 install -r requirements.txt
```

**Erro:** `connection refused` (banco)
```bash
# Solução:
sudo service postgresql start
psql -U postgres -c "CREATE DATABASE condessa_da_penha;"
```

**Erro:** `.env not found`
```bash
# Solução: Criar arquivo .env
cd backend/security
nano .env
# Adicionar:
# DATABASE_URL=postgresql+asyncpg://postgres:SUA_SENHA@localhost:5432/condessa_da_penha
# SECRET_KEY=sua-chave-secreta
```

### Frontend não carrega
**Erro:** `Cannot find module`
```bash
# Solução:
cd front/app
rm -rf node_modules
npm install
```

**Erro:** `CORS error`
```bash
# Solução: Já está configurado no main.py
# Verificar se backend está na porta 3003
# Verificar se frontend está na porta 5173
```

### API retorna erro 500
```bash
# Ver logs do backend no terminal
# Verificar se migrations foram executadas
# Verificar se .env está correto
```

---

## 📊 VERIFICAÇÕES FINAIS

### Backend Funcionando ✅
```bash
# Deve retornar 200 OK
curl -i http://localhost:3003/health

# Deve listar módulos
curl http://localhost:3003/

# Deve ter restaurantes
curl http://localhost:3003/wefood/restaurants
```

### Frontend Funcionando ✅
- [ ] Página carrega sem erros (F12 → Console)
- [ ] Login funciona
- [ ] Navegação entre páginas funciona
- [ ] Imagens carregam
- [ ] Formulários funcionam
- [ ] Requisições à API funcionam (Network tab)

### Banco de Dados ✅
```bash
# Verificar tabelas
wsl psql -U postgres -d condessa_da_penha -c "\dt"

# Deve listar ~19 tabelas:
# - moradores (users)
# - items, olxique_images, olxique_favorites
# - wefood_restaurants, wefood_menu_items, wefood_orders, etc
# - xuittwer_posts, xuittwer_likes, etc
# - reclameali_complaints, etc
# - informe_posts, etc
```

---

## 🎯 TESTE COMPLETO - FLUXO DO USUÁRIO

### Cenário 1: Vender um produto
1. Login
2. Ir para OLXique
3. Clicar em "Anunciar"
4. Upload de 3 fotos
5. Preencher: "Notebook Dell" - R$ 1.500 - Informática - Seminovo
6. Publicar
7. Ver na listagem
8. Clicar e ver detalhes
9. Verificar contador de views incrementou
10. Ir em "Meus Anúncios"
11. Pausar o anúncio
12. Ativar novamente

### Cenário 2: Pedir comida
1. Login
2. Ir para WeFood
3. Buscar "Burger"
4. Clicar em "Burger King Express"
5. Ver cardápio
6. Adicionar "Whopper" ao carrinho
7. Adicionar "Batata Frita"
8. Abrir carrinho
9. Verificar total calculado
10. Finalizar pedido

### Cenário 3: Interação social (se implementado)
1. Ir para Xuittwer
2. Criar post: "Olá vizinhos!"
3. Ver no feed
4. Curtir um post
5. Comentar

---

## 📈 MÉTRICAS DE SUCESSO

Se tudo funcionou, você deve conseguir:

✅ **Backend rodando** na porta 3003  
✅ **Frontend rodando** na porta 5173  
✅ **Banco com 19 tabelas**  
✅ **6 Restaurantes** cadastrados  
✅ **Login funcionando**  
✅ **Criar anúncio** no OLXique  
✅ **Ver cardápio** no WeFood  
✅ **Adicionar ao carrinho**  
✅ **Favoritar produtos**  
✅ **Todas as páginas** carregando  

---

## 🎊 SUCESSO!

Se todos os testes passaram, o projeto está **100% funcional**!

🎉 **PARABÉNS! O ECOSSISTEMA CONDESSA DA PENHA ESTÁ OPERACIONAL!**

---

## 📞 PRÓXIMOS PASSOS

1. ✅ Testar todos os módulos
2. ✅ Ajustar configurações se necessário
3. ✅ Criar usuários de teste
4. ✅ Popular com dados de exemplo
5. ✅ Deploy em produção (quando pronto)

---

**Data:** 24/10/2025  
**Versão:** 5.0.0  
**Status:** ✅ Pronto para validação

