# 🔧 Correção de CORS e Endpoint - Frontend

## 🐛 Problema Identificado

O erro **não é CORS**! Os headers CORS estão funcionando corretamente.

O problema é:
1. ❌ **Porta errada:** `localhost:3033` (deveria ser `3003`)
2. ❌ **Endpoint errado:** `/login` (deveria ser `/auth/login`)

---

## ✅ Correções Aplicadas

### 1. Arquivo `constants.js`

**Antes:**
```javascript
AUTH: 'http://localhost:8000',
LOGIN: `${API_URLS.AUTH}/login`,  // ❌ Endpoint errado
```

**Depois:**
```javascript
AUTH: 'http://localhost:3003',  // ✅ Porta correta
LOGIN: `${API_URLS.AUTH}/auth/login`,  // ✅ Endpoint correto
```

### 2. Arquivo `.env.example`

Atualizado com:
- Porta correta: `3003`
- URLs corretas para todas as APIs
- Comentários explicativos

---

## 🔧 Como Corrigir

### 1. Criar/Atualizar arquivo `.env` no frontend

```bash
cd condessa_da_penha/front/app
cp .env.example .env
```

### 2. Editar o `.env` com as configurações corretas

```env
# Todas as APIs no mesmo backend (porta 3003)
VITE_API_BASE_URL=http://localhost:3003
VITE_AUTH_API_URL=http://localhost:3003
VITE_OLXIQUE_API_URL=http://localhost:3003
VITE_WEFOOD_API_URL=http://localhost:3003
```

### 3. Reiniciar o servidor do frontend

```bash
npm run dev
```

---

## 📋 Endpoints Corretos

### Autenticação
- ✅ Login: `POST http://localhost:3003/auth/login`
- ✅ Registro: `POST http://localhost:3003/auth/register`

### OLXique
- ✅ Listar itens: `GET http://localhost:3003/olxique/items`
- ✅ Criar item: `POST http://localhost:3003/olxique/items`

### Usuários
- ✅ Meu perfil: `GET http://localhost:3003/api/users/me`

---

## 🧪 Testar

### 1. Verificar configuração

```bash
# No frontend, verificar se .env existe
cat .env | grep VITE_AUTH_API_URL
```

Deve mostrar:
```
VITE_AUTH_API_URL=http://localhost:3003
```

### 2. Testar login

```bash
curl -X POST http://localhost:3003/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=fantasma@condominio.com&password=Xtz081992@"
```

**Resposta esperada:**
```json
{
  "access_token": "...",
  "token_type": "bearer",
  "expires_at": 1704873600000
}
```

### 3. Testar no frontend

1. Abrir o navegador
2. Ir para a página de login
3. Fazer login
4. Verificar no Network tab que a requisição vai para:
   - ✅ `http://localhost:3003/auth/login` (não `3033` e não `/login`)

---

## 🔍 Verificação de CORS

O CORS está funcionando! Veja os headers na resposta:

```
access-control-allow-credentials: true
access-control-allow-origin: http://localhost:5173
```

Se ainda houver problemas de CORS, verifique:

1. **Backend `.env`:**
```env
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

2. **Reiniciar backend** após mudanças no `.env`

---

## ✅ Checklist

- [x] `constants.js` atualizado com endpoint correto
- [x] `.env.example` atualizado
- [ ] Criar/atualizar `.env` no frontend
- [ ] Reiniciar servidor frontend
- [ ] Testar login
- [ ] Verificar Network tab

---

## 🎯 Resumo

**Problema:** Endpoint e porta incorretos  
**Solução:** 
- ✅ Endpoint: `/auth/login` (não `/login`)
- ✅ Porta: `3003` (não `3033`)
- ✅ CORS: Já está funcionando

**Próximo passo:** Criar/atualizar `.env` no frontend e reiniciar!

---

**Última atualização:** Janeiro 2025
