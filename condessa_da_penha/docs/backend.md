# Backend - Condessa da Penha

## Visão Geral

O backend do ecossistema Condessa da Penha é construído com **FastAPI**, um framework moderno e rápido para Python, oferecendo uma API RESTful robusta com suporte nativo a operações assíncronas.

## Tecnologias Principais

- **FastAPI 0.115.8** - Framework web moderno
- **SQLAlchemy 2.0.38** - ORM assíncrono
- **PostgreSQL** - Banco de dados relacional
- **AsyncPG** - Driver assíncrono para PostgreSQL
- **JWT** - Autenticação stateless
- **Uvicorn** - Servidor ASGI
- **Pydantic** - Validação de dados

## Estrutura do Projeto

```
backend/security/
├── app/
│   ├── database/
│   │   ├── setup.py              # Configuração do banco
│   │   └── homepage/
│   │       └── models_home.py     # Modelos SQLAlchemy
│   ├── route/
│   │   ├── route.py              # Rotas de autenticação
│   │   └── homepage/
│   │       └── route_home.py     # Rotas do marketplace
│   ├── services/
│   │   ├── crud.py               # Operações CRUD
│   │   ├── security.py           # JWT e segurança
│   │   ├── execution.py          # Schemas Pydantic
│   │   └── guards.py             # Middleware de segurança
│   └── utils/
│       └── logger.py             # Sistema de logs
├── main.py                       # Ponto de entrada
└── requirements.txt              # Dependências
```

## Configuração do Banco de Dados

### Setup (setup.py)
```python
# Configuração assíncrona do PostgreSQL
DATABASE_URL = "postgresql+asyncpg://user:password@host:port/dbname"
engine = create_async_engine(DATABASE_URL, echo=True)
SessionLocal = sessionmaker(bind=engine, class_=AsyncSession)
```

### Características
- **Conexões Assíncronas**: Melhor performance
- **Pool de Conexões**: Gerenciamento eficiente
- **Transações**: Suporte completo a transações
- **Migrações**: Alembic para versionamento do schema

## Modelos de Dados

### User (Moradores)
```python
class User(Base):
    __tablename__ = "moradores"
    
    id = Column(UUID(as_uuid=True), primary_key=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String, nullable=False)
    nome_completo = Column(String, nullable=False)
    bloco = Column(String, nullable=True)
    apartamento = Column(String, nullable=True)
    telefone = Column(String, nullable=True)
    tipo_usuario = Column(String, server_default="morador")
    is_active = Column(Boolean, server_default=text("true"))
    is_admin = Column(Boolean, server_default=text("false"))
    data_criacao = Column(DateTime(timezone=True), server_default=func.now())
```

### Item (Marketplace)
```python
class Item(Base):
    __tablename__ = "items"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False, index=True)
    description = Column(String(500), nullable=False)
    price = Column(Float, nullable=False)
    category = Column(String(64), nullable=False, index=True)
    condition = Column(SAEnum(ItemCondition), nullable=False)
    image_path = Column(String, nullable=False)
    owner_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
```

## Sistema de Autenticação

### JWT Service
```python
class JWTService:
    def __init__(self):
        self.secret_key = "your-secret-key"
        self.algorithm = "HS256"
        self.access_token_expire_minutes = 30
    
    def create_jwt(self, data: dict, expiration: timedelta):
        # Criação de tokens JWT
    
    def verify_jwt(self, token: str):
        # Verificação e decodificação de tokens
```

### Tipos de Usuário
- **Morador**: Usuário padrão do condomínio
- **Síndico**: Administrador do condomínio
- **Admin**: Super administrador do sistema

### Endpoints de Autenticação
- `POST /login` - Autenticação de usuário
- `POST /register` - Registro de novo usuário
- `GET /protected` - Rota protegida (exemplo)

## Operações CRUD

### User Operations
```python
async def create_user(db: AsyncSession, user: UserCreate):
    # Criação de usuário com senha hasheada
    
async def get_user_by_email(db: AsyncSession, email: str):
    # Busca usuário por email
    
async def create_initial_admin(db: AsyncSession):
    # Criação do admin inicial
```

### Item Operations
```python
async def create_item(db: AsyncSession, item: ItemCreate, image_path: str, owner_id: UUID):
    # Criação de item no marketplace
    
async def get_item_by_id(db: AsyncSession, item_id: int):
    # Busca item por ID
    
async def update_item(db: AsyncSession, obj: Item, data: ItemUpdate):
    # Atualização de item
```

## Rotas da API

### Autenticação (`/route.py`)
```python
@router.post("/login")
async def login(form_data: OAuth2PasswordRequestForm, db: AsyncSession):
    # Autenticação com OAuth2

@router.post("/register") 
async def register(user_data: UserCreate, db: Session):
    # Registro de usuário

@router.get("/protected")
async def protected_route(current_user: dict):
    # Rota protegida
```

### Marketplace (`/homepage/route_home.py`)
```python
@router.get("/items")
async def get_items():
    # Lista todos os itens

@router.post("/items")
async def create_item():
    # Cria novo item

@router.get("/items/{item_id}")
async def get_item():
    # Busca item específico

@router.put("/items/{item_id}")
async def update_item():
    # Atualiza item

@router.delete("/items/{item_id}")
async def delete_item():
    # Remove item
```

## Segurança

### Hash de Senhas
```python
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)
```

### Middleware de Autenticação
```python
async def get_current_user_from_token(token: str, db: AsyncSession) -> User:
    # Validação de token JWT
    # Busca usuário no banco
    # Retorna usuário autenticado
```

### Proteção de Rotas
- Todas as rotas protegidas requerem token JWT válido
- Validação automática de permissões
- Logs de tentativas de acesso

## Validação de Dados

### Schemas Pydantic
```python
class UserCreate(BaseModel):
    email: str
    password: str
    nome_completo: str
    bloco: Optional[str] = None
    apartamento: Optional[str] = None
    telefone: Optional[str] = None

class ItemCreate(BaseModel):
    title: str
    description: str
    price: float
    category: Categoria
    condition: CondicaoItem
```

### Validações Automáticas
- Validação de tipos
- Validação de formatos (email, telefone)
- Validação de enums (categoria, condição)
- Sanitização de inputs

## Sistema de Logs

### Logger Configuration
```python
import logging

def log_info(message: str):
    logging.info(f"[INFO] {message}")

def log_error(message: str):
    logging.error(f"[ERROR] {message}")
```

### Logs Estruturados
- Logs de autenticação
- Logs de operações CRUD
- Logs de erros e exceções
- Rastreamento de requests

## Configuração e Deploy

### Variáveis de Ambiente
```bash
DATABASE_URL=postgresql+asyncpg://user:password@host:port/dbname
SECRET_KEY=your-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Execução
```bash
# Desenvolvimento
python main.py

# Produção
uvicorn main:app --host 0.0.0.0 --port 8000
```

## Performance e Otimização

### Operações Assíncronas
- Todas as operações de banco são assíncronas
- Melhor utilização de recursos
- Suporte a concorrência

### Índices de Banco
```python
# Índices para otimização
Index("ix_items_owner_created", "owner_id", "created_at")
Index("ix_items_category_created", "category", "created_at")
```

### Pool de Conexões
- Configuração automática de pool
- Reutilização de conexões
- Timeout configurável

## Monitoramento

### Health Checks
- Endpoint de status da aplicação
- Verificação de conectividade com banco
- Métricas de performance

### Error Handling
- Tratamento centralizado de erros
- Logs detalhados de exceções
- Respostas padronizadas de erro

## Próximas Implementações

1. **Cache Redis**
   - Cache de sessões
   - Cache de queries frequentes
   - Invalidação inteligente

2. **Rate Limiting**
   - Limitação de requests por usuário
   - Proteção contra spam
   - Throttling configurável

3. **Notificações**
   - Sistema de notificações push
   - Emails automáticos
   - Webhooks para integrações

4. **Analytics**
   - Métricas de uso
   - Relatórios de performance
   - Dashboards de monitoramento
