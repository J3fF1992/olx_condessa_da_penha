# 🚀 Comandos Rápidos - Condessa da Penha Backend

## 📋 Comandos Essenciais

### 1. Criar Ambiente Virtual

```bash
# Criar ambiente virtual
python3 -m venv venv

# Ou se python3 não funcionar:
python -m venv venv
```

### 2. Ativar Ambiente Virtual

```bash
# Linux/Mac/WSL:
source venv/bin/activate

# Windows (PowerShell):
venv\Scripts\Activate.ps1

# Windows (CMD):
venv\Scripts\activate.bat
```

### 3. Instalar Dependências

```bash
# Atualizar pip primeiro
pip install --upgrade pip

# Instalar todas as dependências
pip install -r requirements.txt
```

### 4. Configurar Variáveis de Ambiente

```bash
# Verificar se o arquivo .env existe
cat .env

# Se não existir, criar baseado no exemplo (se houver)
# Editar o arquivo .env com suas configurações
nano .env
```

**Conteúdo mínimo do .env:**
```env
DATABASE_URL=postgresql+asyncpg://usuario:senha@localhost:5432/nome_banco
SECRET_KEY=sua-chave-secreta-aqui-mude-em-producao
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 5. Executar o Servidor

```bash
# Opção 1: Usando o main.py
python main.py

# Opção 2: Usando uvicorn diretamente
uvicorn main:app --reload --host 127.0.0.1 --port 3003

# Opção 3: Com mais opções
uvicorn main:app --reload --host 0.0.0.0 --port 3003 --log-level info
```

### 6. Verificar se Está Funcionando

```bash
# Em outro terminal, testar o endpoint
curl http://localhost:3003/health

# Ou abrir no navegador:
# http://localhost:3003/health
# http://localhost:3003/docs (documentação Swagger)
```

---

## 🔄 Comandos do Dia a Dia

### Desativar Ambiente Virtual

```bash
deactivate
```

### Verificar Dependências Instaladas

```bash
pip list
```

### Atualizar Dependências

```bash
pip install --upgrade -r requirements.txt
```

### Ver Logs do Servidor

```bash
# Os logs aparecem automaticamente no terminal onde o servidor está rodando
# Para ver logs mais detalhados, use:
uvicorn main:app --reload --log-level debug
```

---

## 🗄️ Comandos de Banco de Dados

### Executar Migrações

```bash
# Executar migração específica
psql -U usuario -d nome_banco < migrations/008_add_user_profile_fields.sql

# Ou conectar ao banco e executar manualmente
psql -U usuario -d nome_banco
```

### Verificar Conexão com Banco

```bash
# Testar conexão PostgreSQL
psql -U usuario -d nome_banco -c "SELECT version();"
```

---

## 🧪 Comandos de Teste

### Executar Testes

```bash
# Todos os testes
pytest

# Com cobertura
pytest --cov=app

# Teste específico
pytest tests/test_auth.py
```

---

## 📦 Comandos Úteis Adicionais

### Verificar Versão do Python

```bash
python --version
# Deve ser Python 3.10 ou superior
```

### Verificar se o Ambiente Virtual Está Ativo

```bash
# Se estiver ativo, verá (venv) no início do prompt
# Ou execute:
which python  # Linux/Mac
where python  # Windows
```

### Reinstalar Ambiente do Zero

```bash
# Desativar ambiente
deactivate

# Remover ambiente antigo
rm -rf venv  # Linux/Mac
rmdir /s venv  # Windows

# Criar novo
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate  # Windows

# Instalar dependências
pip install --upgrade pip
pip install -r requirements.txt
```

---

## 🎯 Sequência Completa (Primeira Vez)

```bash
# 1. Navegar para o diretório do projeto
cd condessa_da_penha/backend/security

# 2. Criar ambiente virtual
python3 -m venv venv

# 3. Ativar ambiente virtual
source venv/bin/activate  # Linux/Mac/WSL
# ou
venv\Scripts\activate  # Windows

# 4. Atualizar pip
pip install --upgrade pip

# 5. Instalar dependências
pip install -r requirements.txt

# 6. Configurar .env (editar manualmente)
nano .env  # ou use seu editor preferido

# 7. Executar servidor
python main.py

# 8. Testar (em outro terminal)
curl http://localhost:3003/health
```

---

## ⚡ Comando Único (Script)

Você também pode criar um script para automatizar:

**Linux/Mac/WSL - `start.sh`:**
```bash
#!/bin/bash
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
echo "✅ Ambiente configurado! Execute: source venv/bin/activate && python main.py"
```

**Windows - `start.bat`:**
```batch
@echo off
python -m venv venv
call venv\Scripts\activate
pip install --upgrade pip
pip install -r requirements.txt
echo ✅ Ambiente configurado! Execute: venv\Scripts\activate && python main.py
```

**Tornar executável (Linux/Mac):**
```bash
chmod +x start.sh
./start.sh
```

---

## 🐛 Solução de Problemas Rápidos

### Erro: "python3: command not found"
```bash
# Usar python ao invés de python3
python -m venv venv
```

### Erro: "No module named 'fastapi'"
```bash
# Reinstalar dependências
pip install -r requirements.txt
```

### Erro: "Port already in use"
```bash
# Usar outra porta
uvicorn main:app --reload --port 3004
```

### Erro: "Database connection failed"
```bash
# Verificar .env e conexão do banco
cat .env
psql -U usuario -d nome_banco -c "SELECT 1;"
```

---

## 📝 Resumo dos Comandos Mais Usados

```bash
# Criar e ativar ambiente
python3 -m venv venv && source venv/bin/activate

# Instalar dependências
pip install -r requirements.txt

# Rodar servidor
python main.py

# Desativar ambiente
deactivate
```

---

**Dica:** Salve estes comandos para referência rápida! 🚀
