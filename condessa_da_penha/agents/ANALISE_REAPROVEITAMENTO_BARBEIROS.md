# 🔄 Análise de Reaproveitamento - Projeto Barbeiros → OLXique

## 📋 Visão Geral

Este documento analisa o projeto de **Barbeiros (SomaPay/Atendimento DialogFlow)** e identifica componentes que podem ser **reaproveitados** no projeto **OLXique (Condessa da Penha)**, especialmente relacionados a:

1. **Sistema de Autenticação**
2. **Estrutura de Barbeiros/Usuários**
3. **Padrões de Código e Arquitetura**

---

## 🔐 1. Sistema de Autenticação

### ✅ O Que Pode Ser Reaproveitado

#### 1.1. Módulo de Segurança (`app/core/security.py`)

**Arquivo:** `/app/core/security.py`

**Funcionalidades:**
- ✅ Hash de senhas com bcrypt
- ✅ Verificação de senhas
- ✅ Criação de tokens JWT
- ✅ Verificação de tokens JWT
- ✅ Tratamento de senhas longas (limite de 72 bytes do bcrypt)
- ✅ Logging de erros

**Código Reaproveitável:**

```python
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifica se a senha plain corresponde ao hash"""
    try:
        if not hashed_password or len(hashed_password) == 0:
            return False
        if len(plain_password.encode('utf-8')) > 72:
            plain_password = plain_password[:72]
        return pwd_context.verify(plain_password, hashed_password)
    except Exception as e:
        logger.error(f"Erro ao verificar senha: {e}")
        return False

def get_password_hash(password: str) -> str:
    """Gera hash da senha usando bcrypt"""
    if len(password.encode('utf-8')) > 72:
        password = password[:72]
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> dict:
    """Cria token JWT"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    
    expires_at = int(expire.timestamp() * 1000)
    return {
        "access_token": encoded_jwt,
        "expires_at": expires_at
    }

def verify_token(token: str) -> Optional[dict]:
    """Verifica e decodifica token JWT"""
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        return payload
    except JWTError:
        return None
```

**Benefícios:**
- ✅ Código testado e funcional
- ✅ Tratamento robusto de erros
- ✅ Suporte a senhas longas
- ✅ Retorna `expires_at` em milissegundos (útil para frontend)

**Adaptações Necessárias:**
- Ajustar imports para o projeto OLXique
- Verificar se `settings` tem as mesmas variáveis

---

#### 1.2. Dependências de Autenticação (`app/core/dependencies.py`)

**Arquivo:** `/app/core/dependencies.py`

**Funcionalidades:**
- ✅ Dependency para obter usuário autenticado
- ✅ Suporte a token JWT
- ✅ Suporte a token de bot (opcional)
- ✅ Validação de token
- ✅ Busca de usuário no banco

**Código Reaproveitável:**

```python
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from .database import get_db
from .security import verify_token
from app.models import User

security = HTTPBearer()

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
) -> User:
    """Dependency para obter usuário autenticado"""
    token = credentials.credentials
    
    # Verificar token JWT
    payload = verify_token(token)
    
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido ou expirado",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    email: str = payload.get("sub")
    if email is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    user = db.query(User).filter(User.email == email).first()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuário não encontrado",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    return user
```

**Benefícios:**
- ✅ Padrão FastAPI de dependências
- ✅ Tratamento de erros HTTP adequado
- ✅ Reutilizável em todas as rotas protegidas

**Adaptações Necessárias:**
- Remover suporte a token de bot (se não necessário)
- Ajustar modelo `User` para `moradores` (se necessário)

---

#### 1.3. Rotas de Autenticação (`app/api/auth.py`)

**Arquivo:** `/app/api/auth.py`

**Funcionalidades:**
- ✅ Login com JWT
- ✅ Registro de usuários
- ✅ Validação de credenciais
- ✅ Verificação de usuário ativo
- ✅ Retorno de token com expiração

**Código Reaproveitável:**

```python
@router.post("/login", response_model=Token)
async def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    """Endpoint de login - retorna JWT token"""
    user = db.query(User).filter(User.email == login_data.email).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email ou senha incorretos"
        )
    
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Usuário inativo"
        )
    
    if not verify_password(login_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email ou senha incorretos"
        )
    
    expires_delta = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    token_data = create_access_token(
        data={"sub": user.email},
        expires_delta=expires_delta
    )
    
    return token_data

@router.post("/register", response_model=UserResponse, status_code=201)
async def register(user_data: UserRegister, db: Session = Depends(get_db)):
    """Endpoint de registro - cria novo usuário"""
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email já cadastrado"
        )
    
    new_user = User(
        email=user_data.email,
        hashed_password=get_password_hash(user_data.password),
        nome=user_data.nome,
        is_active=True,
        is_admin=False
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return UserResponse(
        id=str(new_user.id),
        email=new_user.email,
        nome=new_user.nome,
        is_active=new_user.is_active,
        is_admin=new_user.is_admin
    )
```

**Benefícios:**
- ✅ Endpoints completos e testados
- ✅ Validações adequadas
- ✅ Mensagens de erro claras
- ✅ Status codes corretos

**Adaptações Necessárias:**
- Ajustar modelo `User` para `moradores`
- Ajustar campos conforme necessário (bloco, apartamento, etc)
- Verificar se `UserResponse` precisa de ajustes

---

#### 1.4. Schemas de Autenticação (`app/schemas/auth.py`)

**Arquivo:** `/app/schemas/auth.py`

**Funcionalidades:**
- ✅ Schemas Pydantic para login
- ✅ Schemas para registro
- ✅ Schemas de resposta
- ✅ Validações de campo

**Código Reaproveitável:**

```python
from pydantic import BaseModel, EmailStr, Field

class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., max_length=72, description="Senha (máximo 72 caracteres)")

class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=72)
    nome: str = Field(..., min_length=2, max_length=255)

class UserResponse(BaseModel):
    id: str
    email: str
    nome: str
    is_active: bool
    is_admin: bool
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    expires_at: int
```

**Benefícios:**
- ✅ Validações automáticas
- ✅ Documentação automática (Swagger)
- ✅ Type hints

**Adaptações Necessárias:**
- Adicionar campos específicos do OLXique (bloco, apartamento, telefone)
- Ajustar `UserResponse` conforme necessário

---

## 👤 2. Estrutura de Usuários/Barbeiros

### ✅ O Que Pode Ser Reaproveitado

#### 2.1. Modelo de Usuário/Barbeiro

**Arquivo:** `/app/models/unified_models.py`

**Estrutura do Modelo Barber:**

```python
class Barber(Base):
    __tablename__ = "barbers"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    nome = Column(String(255), nullable=False)
    telefone = Column(String(20), nullable=True)
    email = Column(String(255), nullable=True)
    instagram = Column(String(255), nullable=True)
    foto_url = Column(Text, nullable=True)
    bio = Column(String(1000), nullable=True)
    avaliacao_media = Column(Float, default=0.0)
    total_avaliacoes = Column(Integer, default=0)
    total_servicos_realizados = Column(Integer, default=0)
    ativo = Column(Boolean, default=True)
    criado_em = Column(DateTime, server_default=func.now())
    atualizado_em = Column(DateTime, server_default=func.now(), onupdate=func.now())
```

**Comparação com Modelo OLXique (`moradores`):**

| Campo Barber | Campo OLXique | Reaproveitável? |
|-------------|---------------|-----------------|
| `id` (UUID) | `id` (UUID) | ✅ Sim |
| `nome` | `nome_completo` | ✅ Sim (ajustar nome) |
| `telefone` | `telefone` | ✅ Sim |
| `email` | `email` | ✅ Sim |
| `instagram` | - | ❌ Não (específico de barbeiros) |
| `foto_url` | - | ✅ Sim (útil para perfil) |
| `bio` | - | ✅ Sim (útil para descrição) |
| `avaliacao_media` | - | ✅ Sim (futuro: avaliações de vendedores) |
| `total_avaliacoes` | - | ✅ Sim (futuro) |
| `total_servicos_realizados` | - | ❌ Não (específico de barbeiros) |
| `ativo` | `is_active` | ✅ Sim |
| `criado_em` | `data_criacao` | ✅ Sim |
| `atualizado_em` | `data_atualizacao` | ✅ Sim |

**Sugestões de Melhorias para OLXique:**

1. **Adicionar `foto_url`** ao modelo `moradores`:
   ```python
   foto_url = Column(Text, nullable=True)  # Foto de perfil do morador
   ```

2. **Adicionar `bio`** ao modelo `moradores`:
   ```python
   bio = Column(String(1000), nullable=True)  # Descrição/bio do morador
   ```

3. **Adicionar campos de avaliação** (futuro):
   ```python
   avaliacao_media = Column(Float, default=0.0)
   total_avaliacoes = Column(Integer, default=0)
   ```

---

#### 2.2. Galeria de Fotos/Vídeos

**Arquivo:** `/app/models/unified_models.py` - `BarberGallery`

**Estrutura:**

```python
class BarberGallery(Base):
    __tablename__ = "barber_gallery"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    barber_id = Column(UUID(as_uuid=True), ForeignKey("barbers.id"), nullable=False)
    tipo = Column(String(20), nullable=False)  # 'foto' ou 'video'
    url = Column(Text, nullable=False)
    thumbnail_url = Column(Text, nullable=True)
    descricao = Column(String(500), nullable=True)
    ordem = Column(Integer, default=0)
    ativo = Column(Boolean, default=True)
    criado_em = Column(DateTime, server_default=func.now())
    atualizado_em = Column(DateTime, server_default=func.now(), onupdate=func.now())
```

**Aplicação no OLXique:**

O OLXique já tem `olxique_images` para imagens de produtos, mas poderia ter uma **galeria de perfil do usuário** similar:

```python
class UserGallery(Base):
    __tablename__ = "user_gallery"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False)
    tipo = Column(String(20), nullable=False)  # 'foto' ou 'video'
    url = Column(Text, nullable=False)
    thumbnail_url = Column(Text, nullable=True)
    descricao = Column(String(500), nullable=True)
    ordem = Column(Integer, default=0)
    ativo = Column(Boolean, default=True)
    criado_em = Column(DateTime, server_default=func.now())
```

**Benefícios:**
- ✅ Permite usuários terem portfólio de produtos vendidos
- ✅ Suporte a vídeos (demos, tutoriais)
- ✅ Ordenação de imagens
- ✅ Thumbnails para vídeos

---

#### 2.3. Endpoints de Gerenciamento

**Arquivo:** `/app/api/barbeiros.py`

**Funcionalidades Reaproveitáveis:**

1. **Listagem com Filtros:**
   ```python
   @router.get("", response_model=List[BarbeiroResponse])
   async def get_barbeiros(
       ativo: Optional[bool] = Query(None),
       current_user: User = Depends(get_current_user),
       db: Session = Depends(get_db)
   ):
       query = db.query(Barber)
       if ativo is not None:
           query = query.filter(Barber.ativo == ativo)
       barbeiros = query.order_by(Barber.nome).all()
       return [BarbeiroResponse.model_validate(b) for b in barbeiros]
   ```

2. **Busca por ID com Relacionamentos:**
   ```python
   @router.get("/{barbeiro_id}", response_model=BarbeiroResponse)
   async def get_barbeiro(
       barbeiro_id: str,
       incluir_galeria: bool = Query(True),
       current_user: User = Depends(get_current_user),
       db: Session = Depends(get_db)
   ):
       # Busca barbeiro
       # Busca galeria se solicitado
       # Retorna resposta completa
   ```

3. **Upload de Foto de Perfil:**
   ```python
   @router.post("/{barbeiro_id}/foto-perfil", response_model=BarbeiroResponse)
   async def upload_foto_perfil(
       barbeiro_id: str,
       file: UploadFile = File(...),
       current_user: User = Depends(get_current_user),
       db: Session = Depends(get_db)
   ):
       # Validação de arquivo
       # Salvar em estrutura de pastas
       # Atualizar foto_url
   ```

**Aplicação no OLXique:**

- ✅ Criar endpoint `/api/users/{user_id}` para buscar perfil completo
- ✅ Criar endpoint `/api/users/{user_id}/foto-perfil` para upload
- ✅ Criar endpoint `/api/users/{user_id}/galeria` para gerenciar galeria
- ✅ Adicionar filtros de busca de usuários

---

## 🏗️ 3. Padrões de Arquitetura

### ✅ O Que Pode Ser Reaproveitado

#### 3.1. Estrutura de Pastas

**Projeto Barbeiros:**
```
app/
├── api/          # Rotas/endpoints
├── core/         # Configurações, database, security
├── models/       # Modelos SQLAlchemy
├── schemas/      # Schemas Pydantic
└── utils/        # Utilitários
```

**Projeto OLXique (atual):**
```
app/
├── route/        # Rotas/endpoints
├── database/     # Modelos e schemas
├── services/     # Serviços/CRUD
└── utils/        # Utilitários
```

**Sugestão de Padronização:**

Manter estrutura do OLXique, mas adicionar:
- ✅ `app/core/` para configurações centralizadas
- ✅ Separar `models/` e `schemas/` claramente

---

#### 3.2. Configurações Centralizadas

**Arquivo:** `/app/core/config.py`

**Funcionalidades:**
- ✅ Settings com Pydantic
- ✅ Variáveis de ambiente
- ✅ Validações de configuração

**Reaproveitável:**
- ✅ Padrão de configuração
- ✅ Uso de `.env`
- ✅ Validação de settings

---

#### 3.3. Utilitários de Upload

**Arquivo:** `/app/api/barbeiros.py` - função `upload_foto_perfil`

**Funcionalidades:**
- ✅ Validação de tipo de arquivo
- ✅ Validação de tamanho
- ✅ Estrutura de pastas organizada
- ✅ Geração de nomes únicos
- ✅ Limpeza de arquivos antigos

**Código Reaproveitável:**

```python
# Validação de extensão
ext = Path(file.filename).suffix.lower()
if ext not in settings.ALLOWED_IMAGE_EXTENSIONS:
    raise HTTPException(...)

# Validação de tamanho
contents = await file.read()
file_size = len(contents)
if file_size > settings.MAX_FILE_SIZE:
    raise HTTPException(...)

# Estrutura de pastas
upload_dir = Path(settings.UPLOAD_DIR) / "barbeiros" / barbeiro_id / "PERFIL"
upload_dir.mkdir(parents=True, exist_ok=True)

# Nome único
unique_filename = f"{uuid.uuid4()}{ext}"

# Salvar arquivo
with open(file_path, "wb") as f:
    f.write(contents)
```

**Aplicação no OLXique:**

- ✅ Já usado em `items.py` para upload de imagens
- ✅ Pode ser extraído para função utilitária reutilizável

---

## 📊 4. Comparação de Funcionalidades

### Autenticação

| Funcionalidade | Barbeiros | OLXique | Reaproveitável? |
|---------------|-----------|---------|-----------------|
| Login JWT | ✅ | ✅ | ✅ Sim (melhorar) |
| Registro | ✅ | ❌ | ✅ Sim (adicionar) |
| Hash bcrypt | ✅ | ✅ | ✅ Sim (melhorar) |
| Verificação de token | ✅ | ✅ | ✅ Sim (melhorar) |
| Refresh token | ❌ | ❌ | ⚠️ Adicionar (futuro) |

### Usuários

| Funcionalidade | Barbeiros | OLXique | Reaproveitável? |
|---------------|-----------|---------|-----------------|
| Foto de perfil | ✅ | ❌ | ✅ Sim (adicionar) |
| Bio/Descrição | ✅ | ❌ | ✅ Sim (adicionar) |
| Galeria | ✅ | ❌ | ✅ Sim (adicionar) |
| Avaliações | ✅ | ❌ | ✅ Sim (futuro) |
| Estatísticas | ✅ | ❌ | ✅ Sim (futuro) |

### Upload de Arquivos

| Funcionalidade | Barbeiros | OLXique | Reaproveitável? |
|---------------|-----------|---------|-----------------|
| Validação de tipo | ✅ | ✅ | ✅ Sim (padronizar) |
| Validação de tamanho | ✅ | ✅ | ✅ Sim (padronizar) |
| Estrutura de pastas | ✅ | ✅ | ✅ Sim (padronizar) |
| Nomes únicos | ✅ | ✅ | ✅ Sim (padronizar) |

---

## 🎯 5. Plano de Implementação

### Fase 1: Autenticação (Prioridade Alta)

1. **Copiar módulo de segurança:**
   - ✅ `app/core/security.py` → `app/services/security.py` (ou manter em core)
   - ✅ Ajustar imports
   - ✅ Testar hash e verificação

2. **Melhorar dependências:**
   - ✅ Atualizar `get_current_user_from_token` com código do projeto barbeiros
   - ✅ Adicionar tratamento de erros melhorado

3. **Adicionar endpoint de registro:**
   - ✅ Criar rota `/auth/register`
   - ✅ Validar email único
   - ✅ Hash de senha
   - ✅ Retornar usuário criado

### Fase 2: Perfil de Usuário (Prioridade Média)

1. **Adicionar campos ao modelo:**
   - ✅ `foto_url` em `moradores`
   - ✅ `bio` em `moradores`
   - ✅ Criar migração SQL

2. **Criar endpoints de perfil:**
   - ✅ `GET /api/users/{user_id}` - Buscar perfil
   - ✅ `PUT /api/users/{user_id}` - Atualizar perfil
   - ✅ `POST /api/users/{user_id}/foto-perfil` - Upload de foto

3. **Criar galeria de usuário (opcional):**
   - ✅ Tabela `user_gallery`
   - ✅ Endpoints de CRUD
   - ✅ Upload de fotos/vídeos

### Fase 3: Melhorias (Prioridade Baixa)

1. **Padronizar upload de arquivos:**
   - ✅ Criar função utilitária `upload_file()`
   - ✅ Reutilizar em todos os endpoints

2. **Adicionar avaliações (futuro):**
   - ✅ Tabela `reviews`
   - ✅ Sistema de rating
   - ✅ Cálculo de média

---

## 📝 6. Código Pronto para Copiar

### 6.1. Módulo de Segurança Completo

```python
# app/services/security.py (ou app/core/security.py)
from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from passlib.context import CryptContext
from app.core.config import settings  # ou app.utils.config
import logging

logger = logging.getLogger(__name__)
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifica se a senha plain corresponde ao hash"""
    try:
        if not hashed_password or len(hashed_password) == 0:
            logger.warning("Hash de senha vazio ou inválido")
            return False
        if len(plain_password.encode('utf-8')) > 72:
            logger.warning(f"Senha muito longa, truncando")
            plain_password = plain_password[:72]
        return pwd_context.verify(plain_password, hashed_password)
    except Exception as e:
        logger.error(f"Erro ao verificar senha: {e}")
        return False

def get_password_hash(password: str) -> str:
    """Gera hash da senha usando bcrypt"""
    if len(password.encode('utf-8')) > 72:
        password = password[:72]
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> dict:
    """Cria token JWT"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    expires_at = int(expire.timestamp() * 1000)
    
    return {
        "access_token": encoded_jwt,
        "expires_at": expires_at
    }

def verify_token(token: str) -> Optional[dict]:
    """Verifica e decodifica token JWT"""
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        return payload
    except JWTError:
        return None
```

### 6.2. Endpoint de Registro

```python
# app/route/auth/register.py (ou adicionar em route.py)
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.setup import get_db
from app.database.homepage.models_home import User
from app.services.security import get_password_hash
from app.schemas.auth import UserRegister, UserResponse

router = APIRouter()

@router.post("/register", response_model=UserResponse, status_code=201)
async def register(user_data: UserRegister, db: Session = Depends(get_db)):
    """Endpoint de registro - cria novo usuário"""
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email já cadastrado"
        )
    
    new_user = User(
        email=user_data.email,
        hashed_password=get_password_hash(user_data.password),
        nome_completo=user_data.nome,  # Ajustar conforme modelo
        is_active=True,
        is_admin=False
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return UserResponse(
        id=str(new_user.id),
        email=new_user.email,
        nome=new_user.nome_completo,
        is_active=new_user.is_active,
        is_admin=new_user.is_admin
    )
```

---

## ✅ Checklist de Reaproveitamento

### Autenticação
- [ ] Copiar `security.py` com melhorias
- [ ] Atualizar `get_current_user_from_token`
- [ ] Adicionar endpoint `/auth/register`
- [ ] Testar hash e verificação de senhas
- [ ] Testar criação e verificação de tokens

### Perfil de Usuário
- [ ] Adicionar `foto_url` ao modelo `moradores`
- [ ] Adicionar `bio` ao modelo `moradores`
- [ ] Criar migração SQL
- [ ] Criar endpoint `GET /api/users/{user_id}`
- [ ] Criar endpoint `PUT /api/users/{user_id}`
- [ ] Criar endpoint `POST /api/users/{user_id}/foto-perfil`

### Utilitários
- [ ] Criar função `upload_file()` reutilizável
- [ ] Padronizar validações de arquivo
- [ ] Padronizar estrutura de pastas

---

## 📚 Conclusão

O projeto de **Barbeiros** tem uma estrutura de **autenticação robusta** e **gerenciamento de usuários** que pode ser **facilmente adaptada** para o projeto **OLXique**. Os principais pontos de reaproveitamento são:

1. ✅ **Sistema de autenticação completo** (login, registro, JWT)
2. ✅ **Módulo de segurança** (hash, verificação, tokens)
3. ✅ **Padrões de upload de arquivos**
4. ✅ **Estrutura de perfil de usuário** (foto, bio, galeria)
5. ✅ **Padrões de código e arquitetura**

**Próximos passos:**
1. Implementar melhorias de autenticação
2. Adicionar perfil de usuário completo
3. Padronizar upload de arquivos
4. Considerar sistema de avaliações (futuro)

---

**Última atualização:** Janeiro 2025  
**Versão:** 1.0.0
