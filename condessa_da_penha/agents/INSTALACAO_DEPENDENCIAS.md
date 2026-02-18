# 📦 Instalação de Dependências - Condessa da Penha Backend

## 🎯 Visão Geral

Este guia explica como instalar e gerenciar as dependências do projeto Condessa da Penha Backend.

---

## 📋 Arquivos de Requirements

O projeto possui três arquivos de requirements:

1. **`requirements.txt`** - Dependências completas (produção + desenvolvimento)
2. **`requirements-dev.txt`** - Dependências de desenvolvimento (testes, linting, etc)
3. **`requirements-minimal.txt`** - Apenas dependências essenciais (produção mínima)

---

## 🚀 Instalação Rápida

### Opção 1: Instalação Completa (Recomendado)

```bash
# Criar ambiente virtual
python -m venv venv

# Ativar ambiente virtual
# Linux/Mac:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Instalar dependências
pip install --upgrade pip
pip install -r requirements.txt
```

### Opção 2: Instalação Mínima (Produção)

```bash
# Criar ambiente virtual
python -m venv venv

# Ativar ambiente virtual
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate    # Windows

# Instalar apenas dependências essenciais
pip install --upgrade pip
pip install -r requirements-minimal.txt
```

### Opção 3: Instalação com Dev Tools

```bash
# Instalar dependências base
pip install -r requirements.txt

# Instalar dependências de desenvolvimento
pip install -r requirements-dev.txt
```

---

## 📦 Dependências Principais

### Core Framework
- **FastAPI** (0.115.8) - Framework web moderno
- **Uvicorn** (0.34.0) - Servidor ASGI
- **Starlette** (0.45.3) - Framework base

### Database
- **SQLAlchemy** (2.0.38) - ORM
- **asyncpg** (0.30.0) - Driver PostgreSQL assíncrono
- **psycopg2-binary** (2.9.10) - Driver PostgreSQL síncrono
- **Alembic** (1.14.1) - Migrações de banco

### Authentication
- **python-jose** (3.3.0) - JWT tokens
- **passlib** (1.7.4) - Hash de senhas
- **bcrypt** (4.3.0) - Algoritmo de hash
- **cryptography** (44.0.0) - Criptografia

### Validation
- **Pydantic** (2.10.6) - Validação de dados
- **email-validator** (2.2.0) - Validação de emails

### File Upload
- **python-multipart** (0.0.20) - Upload de arquivos

---

## 🔧 Comandos Úteis

### Verificar Instalação

```bash
# Verificar versão do Python
python --version  # Deve ser 3.10+

# Verificar pip
pip --version

# Listar pacotes instalados
pip list

# Verificar pacote específico
pip show fastapi
```

### Atualizar Dependências

```bash
# Atualizar pip
pip install --upgrade pip

# Atualizar todas as dependências
pip install --upgrade -r requirements.txt

# Atualizar pacote específico
pip install --upgrade fastapi
```

### Gerar Requirements Atualizado

```bash
# Gerar requirements.txt a partir do ambiente atual
pip freeze > requirements.txt

# Gerar apenas pacotes principais (sem sub-dependências)
pip list --format=freeze | grep -v "^\-e" > requirements.txt
```

### Limpar Ambiente

```bash
# Desinstalar todos os pacotes
pip freeze | xargs pip uninstall -y

# Remover ambiente virtual
deactivate  # Se estiver ativo
rm -rf venv  # Linux/Mac
rmdir /s venv  # Windows
```

---

## 🐍 Versões do Python

### Requisitos
- **Python 3.10+** (recomendado: Python 3.11 ou 3.12)

### Verificar Versão

```bash
python --version
```

### Instalar Python (se necessário)

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install python3.11 python3.11-venv python3-pip
```

**Mac (Homebrew):**
```bash
brew install python@3.11
```

**Windows:**
- Baixar do site oficial: https://www.python.org/downloads/

---

## 🔐 Variáveis de Ambiente

Após instalar as dependências, configure o arquivo `.env`:

```bash
# Copiar exemplo
cp .env.example .env

# Editar com suas configurações
nano .env  # ou use seu editor preferido
```

**Variáveis necessárias:**
```env
DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/dbname
SECRET_KEY=sua-chave-secreta-aqui
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

---

## 🧪 Testar Instalação

### Teste Rápido

```bash
# Ativar ambiente virtual
source venv/bin/activate

# Executar servidor
python main.py

# Ou com uvicorn diretamente
uvicorn main:app --reload --host 127.0.0.1 --port 3003
```

### Verificar Endpoints

```bash
# Health check
curl http://localhost:3003/health

# Root endpoint
curl http://localhost:3003/
```

---

## 🐛 Resolução de Problemas

### Erro: "No module named 'X'"

```bash
# Reinstalar dependências
pip install -r requirements.txt
```

### Erro: "Failed building wheel"

```bash
# Instalar ferramentas de build
# Linux:
sudo apt install build-essential python3-dev

# Mac:
xcode-select --install

# Windows:
# Instalar Visual C++ Build Tools
```

### Erro: "psycopg2 installation failed"

```bash
# Linux (Ubuntu/Debian):
sudo apt install libpq-dev python3-dev

# Mac:
brew install postgresql

# Windows:
# Usar psycopg2-binary (já incluído)
```

### Conflitos de Versão

```bash
# Criar novo ambiente virtual limpo
deactivate
rm -rf venv
python -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

---

## 📚 Dependências por Categoria

### Essenciais (Produção)
- fastapi
- uvicorn
- sqlalchemy
- asyncpg
- python-jose
- passlib
- pydantic
- python-multipart
- python-dotenv

### Desenvolvimento
- pytest
- black
- flake8
- mypy
- ipython

### Opcionais
- pandas (para relatórios)
- numpy (dependência do pandas)
- openpyxl (para Excel)

---

## ✅ Checklist de Instalação

- [ ] Python 3.10+ instalado
- [ ] Ambiente virtual criado
- [ ] Ambiente virtual ativado
- [ ] pip atualizado
- [ ] Dependências instaladas
- [ ] Arquivo .env configurado
- [ ] Servidor testado e funcionando

---

## 📞 Suporte

Se encontrar problemas:

1. Verificar versão do Python: `python --version`
2. Verificar se o ambiente virtual está ativo
3. Tentar reinstalar dependências
4. Verificar logs de erro
5. Consultar documentação das bibliotecas

---

**Última atualização:** Janeiro 2025  
**Versão:** 1.0.0
