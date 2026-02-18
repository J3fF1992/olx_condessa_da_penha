# ⚙️ Configuração de Variáveis de Ambiente - Condessa da Penha

## 📋 Visão Geral

O projeto usa variáveis de ambiente para configuração. Todas as configurações importantes podem ser ajustadas através do arquivo `.env`.

---

## 🚀 Configuração Rápida

### 1. Copiar arquivo de exemplo

```bash
cp .env.example .env
```

### 2. Editar o arquivo .env

```bash
nano .env  # ou use seu editor preferido
```

### 3. Ajustar configurações conforme necessário

---

## 📝 Variáveis Disponíveis

### 🔌 SERVER

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `HOST` | `127.0.0.1` | Host onde o servidor escuta |
| `PORT` | `3003` | Porta do servidor |

**Exemplos:**
```env
# Desenvolvimento (apenas local)
HOST=127.0.0.1
PORT=3003

# Produção (aceita conexões externas)
HOST=0.0.0.0
PORT=8000
```

---

### 🌐 CORS

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `CORS_ORIGINS` | `http://localhost:5173,...` | Origens permitidas (separadas por vírgula) |
| `CORS_CREDENTIALS` | `true` | Permitir credenciais |
| `CORS_METHODS` | `*` | Métodos HTTP permitidos |
| `CORS_HEADERS` | `*` | Headers permitidos |

**Exemplos:**
```env
# Desenvolvimento
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173

# Produção
CORS_ORIGINS=https://condominio.com,https://www.condominio.com

# Permitir todas as origens (não recomendado para produção)
CORS_ORIGINS=*
```

---

### 🔐 SECURITY

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `SECRET_KEY` | `supersecretkey...` | Chave secreta para JWT |
| `ALGORITHM` | `HS256` | Algoritmo JWT |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `30` | Expiração do token (minutos) |

**Gerar chave secreta segura:**
```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

---

### 🗄️ DATABASE

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `DATABASE_URL` | - | URL de conexão PostgreSQL |

**Formato:**
```
postgresql+asyncpg://usuario:senha@host:porta/nome_banco
```

**Exemplo:**
```env
DATABASE_URL=postgresql+asyncpg://root:senha123@localhost:5432/condessa_db
```

**Nota:** Se a senha contém caracteres especiais, use URL encoding:
- `@` → `%40`
- `#` → `%23`
- `$` → `%24`
- etc.

---

### 👤 ADMIN

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `ADMIN_EMAIL` | `fantasma@condominio.com` | Email do admin inicial |
| `ADMIN_PASSWORD` | `Xtz081992@` | Senha do admin inicial |

**⚠️ IMPORTANTE:** Altere a senha em produção!

---

### 📁 UPLOAD

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `UPLOAD_DIR` | `uploads` | Diretório de uploads |
| `MAX_FILE_SIZE` | `5242880` | Tamanho máximo (bytes) = 5MB |

---

## 🎯 Configurações por Ambiente

### Desenvolvimento

```env
HOST=127.0.0.1
PORT=3003
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
SECRET_KEY=dev-secret-key-change-in-production
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

### Produção

```env
HOST=0.0.0.0
PORT=8000
CORS_ORIGINS=https://condominio.com,https://www.condominio.com
SECRET_KEY=chave-super-secreta-gerada-aleatoriamente
ACCESS_TOKEN_EXPIRE_MINUTES=30
ADMIN_PASSWORD=senha-super-segura-aqui
```

---

## 🔧 Como Usar

### 1. Criar arquivo .env

```bash
# Copiar exemplo
cp .env.example .env

# Editar
nano .env
```

### 2. Ajustar variáveis

Edite as variáveis conforme seu ambiente.

### 3. Reiniciar servidor

```bash
python main.py
```

As configurações serão carregadas automaticamente!

---

## ✅ Verificar Configurações

### Verificar variáveis carregadas

Adicione temporariamente no código:

```python
from app.core.config import settings
print(f"Host: {settings.HOST}")
print(f"Port: {settings.PORT}")
print(f"CORS Origins: {settings.get_cors_origins()}")
```

### Testar CORS

```bash
# Testar de uma origem permitida
curl -H "Origin: http://localhost:5173" \
     -H "Access-Control-Request-Method: GET" \
     -H "Access-Control-Request-Headers: X-Requested-With" \
     -X OPTIONS \
     http://localhost:3003/health
```

---

## 🐛 Solução de Problemas

### Erro: "DATABASE_URL not found"

**Causa:** Variável não definida no .env

**Solução:**
```bash
# Verificar se .env existe
ls -la .env

# Verificar conteúdo
cat .env | grep DATABASE_URL
```

### CORS não funciona

**Verificar:**
1. Origens estão corretas no `CORS_ORIGINS`?
2. Vírgulas estão corretas (sem espaços extras)?
3. Servidor foi reiniciado após mudanças?

**Teste:**
```bash
# Verificar headers CORS na resposta
curl -v -H "Origin: http://localhost:5173" http://localhost:3003/health
```

### Porta já em uso

**Solução:**
```env
# Usar outra porta
PORT=3004
```

Ou matar o processo:
```bash
# Linux/Mac
lsof -ti:3003 | xargs kill -9

# Windows
netstat -ano | findstr :3003
taskkill /PID <PID> /F
```

---

## 📚 Exemplo Completo de .env

```env
# Database
DATABASE_URL=postgresql+asyncpg://root:senha123@localhost:5432/condessa_db

# Server
HOST=127.0.0.1
PORT=3003

# Security
SECRET_KEY=minha-chave-secreta-super-segura-aqui
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173
CORS_CREDENTIALS=true
CORS_METHODS=*
CORS_HEADERS=*

# Admin
ADMIN_EMAIL=fantasma@condominio.com
ADMIN_PASSWORD=MinhaSenhaSegura123!

# Upload
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880
```

---

## 🔒 Segurança

### ⚠️ IMPORTANTE

1. **Nunca commite o arquivo `.env` no Git!**
   - Já está no `.gitignore`
   - Use `.env.example` como template

2. **Altere as senhas padrão em produção:**
   - `SECRET_KEY`
   - `ADMIN_PASSWORD`
   - Senha do banco de dados

3. **Use chaves seguras:**
   ```bash
   python -c "import secrets; print(secrets.token_urlsafe(32))"
   ```

4. **Restrinja CORS em produção:**
   - Não use `*` para `CORS_ORIGINS`
   - Liste apenas domínios específicos

---

## 📝 Checklist

- [ ] Arquivo `.env` criado a partir de `.env.example`
- [ ] `DATABASE_URL` configurado corretamente
- [ ] `HOST` e `PORT` ajustados
- [ ] `CORS_ORIGINS` configurado com origens do frontend
- [ ] `SECRET_KEY` alterada (produção)
- [ ] `ADMIN_PASSWORD` alterada (produção)
- [ ] Servidor testado e funcionando

---

**Última atualização:** Janeiro 2025  
**Versão:** 1.0.0
