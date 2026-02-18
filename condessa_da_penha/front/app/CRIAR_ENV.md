# Como Criar o Arquivo .env.example

Se o arquivo `.env.example` não foi criado automaticamente, você pode criá-lo manualmente seguindo estes passos:

## Opção 1: Via Terminal (Linux/WSL)

```bash
cd condessa_da_penha/front/app
cat > .env.example << 'EOF'
# ============================================
# CONFIGURAÇÃO DE VARIÁVEIS DE AMBIENTE
# Condessa Da Penha - Frontend
# ============================================

# API URLs - Backend
# Configure as URLs das APIs do backend
VITE_AUTH_API_URL=http://localhost:8000
VITE_OLXIQUE_API_URL=http://localhost:3003
VITE_WEFOOD_API_URL=http://localhost:3003

# Environment
# Desenvolvimento: development
# Produção: production
VITE_ENV=development

# Frontend URL
# URL do frontend (para CORS e redirecionamentos)
VITE_FRONTEND_URL=http://localhost:5173

# ============================================
# INSTRUÇÕES:
# 1. Copie este arquivo para .env: cp .env.example .env
# 2. Edite o .env com as URLs corretas do seu ambiente
# 3. NUNCA commite o arquivo .env no repositório
# 4. Reinicie o servidor após alterar o .env
# ============================================
EOF
```

## Opção 2: Criar Manualmente

1. Crie um arquivo chamado `.env.example` na pasta `condessa_da_penha/front/app/`
2. Cole o seguinte conteúdo:

```env
# ============================================
# CONFIGURAÇÃO DE VARIÁVEIS DE AMBIENTE
# Condessa Da Penha - Frontend
# ============================================

# API URLs - Backend
# Configure as URLs das APIs do backend
VITE_AUTH_API_URL=http://localhost:8000
VITE_OLXIQUE_API_URL=http://localhost:3003
VITE_WEFOOD_API_URL=http://localhost:3003

# Environment
# Desenvolvimento: development
# Produção: production
VITE_ENV=development

# Frontend URL
# URL do frontend (para CORS e redirecionamentos)
VITE_FRONTEND_URL=http://localhost:5173

# ============================================
# INSTRUÇÕES:
# 1. Copie este arquivo para .env: cp .env.example .env
# 2. Edite o .env com as URLs corretas do seu ambiente
# 3. NUNCA commite o arquivo .env no repositório
# 4. Reinicie o servidor após alterar o .env
# ============================================
```

## Após Criar o .env.example

1. **Copie para .env**:
   ```bash
   cp .env.example .env
   ```

2. **Edite o .env** com as URLs corretas do seu ambiente

3. **Adicione .env ao .gitignore** (se ainda não estiver):
   ```
   .env
   .env.local
   .env.*.local
   ```

4. **Reinicie o servidor de desenvolvimento** após criar/alterar o .env

## Variáveis Disponíveis

- `VITE_AUTH_API_URL`: URL da API de autenticação (padrão: http://localhost:8000)
- `VITE_OLXIQUE_API_URL`: URL da API do OLXique (padrão: http://localhost:3003)
- `VITE_WEFOOD_API_URL`: URL da API do WeFood (padrão: http://localhost:3003)
- `VITE_ENV`: Ambiente da aplicação (development/production)
- `VITE_FRONTEND_URL`: URL do frontend (para CORS e redirecionamentos)

## Importante

⚠️ **NUNCA** commite o arquivo `.env` no repositório Git!
✅ O arquivo `.env.example` deve ser commitado como referência
