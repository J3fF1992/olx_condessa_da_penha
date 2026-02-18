# 🔐 Autenticação Bearer Token - Documentação Completa

## 📋 Visão Geral

O sistema usa **JWT Bearer Tokens** para autenticação. Este documento explica como funciona o fluxo completo de autenticação.

---

## 🔄 Fluxo de Autenticação

### 1. Login (Obter Token)

**Endpoint:** `POST /auth/login`

**Formato:** `application/x-www-form-urlencoded`

**Parâmetros:**
- `username`: Email do usuário
- `password`: Senha do usuário

**Exemplo de Requisição:**
```bash
curl -X POST http://localhost:3003/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=usuario@email.com&password=senha123"
```

**Resposta de Sucesso (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_at": 1704873600000
}
```

**Resposta de Erro (401):**
```json
{
  "detail": "Email ou senha incorretos"
}
```

---

### 2. Usar Token em Requisições Protegidas

Após obter o token, envie-o no header `Authorization` de todas as requisições protegidas.

**Formato do Header:**
```
Authorization: Bearer <access_token>
```

**Exemplo:**
```bash
curl -X GET http://localhost:3003/api/users/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 🔧 Implementação Técnica

### Estrutura do Token JWT

O token contém:

```json
{
  "sub": "usuario@email.com",        // Email do usuário (subject)
  "tipo_usuario": "morador",         // Tipo de usuário
  "user_id": "uuid-do-usuario",      // ID do usuário
  "exp": 1704873600                  // Timestamp de expiração
}
```

### Validação do Token

1. **Extração:** O FastAPI extrai o token do header `Authorization: Bearer <token>`
2. **Verificação:** Verifica assinatura e expiração
3. **Decodificação:** Extrai o payload (email, tipo_usuario, etc)
4. **Busca:** Busca o usuário no banco de dados pelo email
5. **Validação:** Verifica se o usuário está ativo
6. **Retorno:** Retorna o objeto `User` completo

---

## 📝 Código de Referência

### Endpoint de Login

```python
@router.post("/login")
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db),
):
    # 1. Buscar usuário
    user = await get_user_by_email(db, form_data.username)
    
    # 2. Validar credenciais
    if not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(401, "Email ou senha incorretos")
    
    # 3. Criar token
    token_data = create_access_token(
        data={"sub": user.email, "tipo_usuario": user.tipo_usuario},
        expires_delta=timedelta(minutes=30)
    )
    
    # 4. Retornar token
    return token_data
```

### Dependency de Autenticação

```python
async def get_current_user_from_token(
    token: str = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db)
) -> User:
    # 1. Verificar token
    payload = verify_token(token)
    
    # 2. Extrair email
    email = payload.get("sub")
    
    # 3. Buscar usuário
    user = await db.execute(select(User).where(User.email == email))
    
    # 4. Retornar usuário
    return user
```

### Uso em Rotas Protegidas

```python
@router.get("/me")
async def get_profile(
    current_user: User = Depends(get_current_user_from_token),
):
    return {"user": current_user}
```

---

## 🎯 Exemplos de Uso

### Frontend (JavaScript/React)

```javascript
// 1. Login
const loginResponse = await fetch('http://localhost:3003/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  body: new URLSearchParams({
    username: 'usuario@email.com',
    password: 'senha123'
  })
});

const { access_token, expires_at } = await loginResponse.json();

// 2. Salvar token
localStorage.setItem('token', access_token);
localStorage.setItem('token_expires_at', expires_at);

// 3. Usar token em requisições
const response = await fetch('http://localhost:3003/api/users/me', {
  headers: {
    'Authorization': `Bearer ${access_token}`
  }
});
```

### Python (Requests)

```python
import requests

# 1. Login
response = requests.post(
    'http://localhost:3003/auth/login',
    data={
        'username': 'usuario@email.com',
        'password': 'senha123'
    }
)

token_data = response.json()
access_token = token_data['access_token']

# 2. Usar token
headers = {'Authorization': f'Bearer {access_token}'}
response = requests.get(
    'http://localhost:3003/api/users/me',
    headers=headers
)
```

### cURL

```bash
# 1. Login
TOKEN=$(curl -X POST http://localhost:3003/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=usuario@email.com&password=senha123" \
  | jq -r '.access_token')

# 2. Usar token
curl -X GET http://localhost:3003/api/users/me \
  -H "Authorization: Bearer $TOKEN"
```

---

## ⚙️ Configurações

### Tempo de Expiração

Configurado no `.env`:

```env
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Chave Secreta

Configurada no `.env`:

```env
SECRET_KEY=sua-chave-secreta-aqui
```

**⚠️ IMPORTANTE:** Altere a chave secreta em produção!

---

## 🔒 Segurança

### Boas Práticas

1. ✅ **Sempre use HTTPS em produção**
2. ✅ **Nunca exponha o token no frontend** (armazene com segurança)
3. ✅ **Valide expiração no frontend** antes de fazer requisições
4. ✅ **Use refresh tokens** para renovação automática (futuro)
5. ✅ **Implemente logout** que invalida o token (futuro)

### Validações Implementadas

- ✅ Verificação de assinatura do token
- ✅ Verificação de expiração
- ✅ Validação de usuário ativo
- ✅ Headers `WWW-Authenticate` corretos
- ✅ Mensagens de erro padronizadas

---

## 🐛 Tratamento de Erros

### Token Inválido

**Status:** `401 Unauthorized`

**Resposta:**
```json
{
  "detail": "Token inválido ou expirado"
}
```

**Headers:**
```
WWW-Authenticate: Bearer
```

### Token Não Fornecido

**Status:** `403 Forbidden`

**Resposta:**
```json
{
  "detail": "Not authenticated"
}
```

### Usuário Inativo

**Status:** `403 Forbidden`

**Resposta:**
```json
{
  "detail": "Usuário inativo"
}
```

---

## 📊 Estrutura do Token

### Header
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

### Payload
```json
{
  "sub": "usuario@email.com",
  "tipo_usuario": "morador",
  "user_id": "uuid-do-usuario",
  "exp": 1704873600,
  "iat": 1704871800
}
```

### Assinatura
```
HMACSHA256(
  base64UrlEncode(header) + "." + base64UrlEncode(payload),
  secret_key
)
```

---

## ✅ Checklist de Implementação

- [x] Endpoint de login retorna token JWT
- [x] Token inclui `access_token`, `token_type`, `expires_at`
- [x] Dependency `get_current_user_from_token` funciona
- [x] Validação de token implementada
- [x] Verificação de usuário ativo
- [x] Headers `WWW-Authenticate` corretos
- [x] Mensagens de erro padronizadas
- [x] Logs de autenticação
- [ ] Refresh token (futuro)
- [ ] Logout com invalidação (futuro)
- [ ] Blacklist de tokens (futuro)

---

## 🎯 Resumo

✅ **Login:** `POST /auth/login` retorna Bearer Token  
✅ **Uso:** Enviar token no header `Authorization: Bearer <token>`  
✅ **Validação:** Automática via dependency `get_current_user_from_token`  
✅ **Segurança:** Tokens assinados e com expiração  
✅ **Erros:** Tratamento adequado com status codes corretos  

---

**Última atualização:** Janeiro 2025  
**Versão:** 1.0.0
