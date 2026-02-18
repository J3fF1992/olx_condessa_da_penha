from typing import Annotated
from fastapi import Depends, HTTPException, status
from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.setup import get_db
from uuid import UUID
from app.database.homepage.models_home import User
from ..utils.logger import log_info
from app.services.security import JWTService, jwt_service
import uuid
from fastapi import Depends, status
from sqlalchemy import select # <--- NOVO: Importar 'select'
from ..services.execution import UserCreate
from passlib.context import CryptContext
from ..database.schemas.homepage.olxique.schemas import ItemCreate, Categoria, CondicaoItem,ItemUpdate
from ..database.homepage.models_home import Item

# Usar o mesmo oauth2_scheme do security.py para consistência
from app.services.security import oauth2_scheme


async def create_initial_admin(db: AsyncSession):
    """
    Cria ou verifica o usuário admin inicial.
    
    Retorna o usuário admin (criado ou existente).
    """
    from ..utils.logger import log_info, log_error
    from app.core.config import settings
    
    admin_email = settings.ADMIN_EMAIL
    admin_password = settings.ADMIN_PASSWORD
    
    try:
        result = await db.execute(select(User).filter(User.email == admin_email))
        existing_user = result.scalars().first()
        
        if not existing_user:
            log_info(f"Criando usuário admin inicial: {admin_email}")
            hashed_password = get_password_hash(admin_password)
            admin_user = User(
                email=admin_email,
                hashed_password=hashed_password,
                nome_completo="Fantasma Admin",
                bloco="1",
                apartamento="01",
                telefone="999999999",
                tipo_usuario='síndico',
                is_admin=True,
                is_active=True
            )
            db.add(admin_user)
            await db.commit()
            await db.refresh(admin_user)
            log_info(f"admin: created email={admin_email}")
            return admin_user
        else:
            log_info(f"admin: already exists email={admin_email}")
            # Verificar se o admin está ativo, se não, ativar
            if not existing_user.is_active:
                existing_user.is_active = True
                await db.commit()
                log_info(f"admin: reactivated email={admin_email}")
            return existing_user
    except Exception as e:
        log_error(f"Erro ao criar/verificar admin: {str(e)}")
        await db.rollback()
        raise
    
async def get_user_by_email(db: AsyncSession, email: str):
    log_info(f"Buscando usuário com email: {email}")
    result = await db.execute(select(User).filter(User.email == email))
    return result.scalars().first()


def _enum_to_value(val, enum_cls=None, field_name="campo") -> str:
    if hasattr(val, "value"):
        return val.value
    if isinstance(val, str):
        if enum_cls is None:
            return val
        try:
            return enum_cls(val).value
        except Exception:
            raise HTTPException(status_code=422, detail=f"{field_name} inválido: {val}")
    return str(val)


async def create_item(db: AsyncSession, item: ItemCreate, image_path: str, owner_id: UUID) -> Item:
    obj = Item(
        title=item.title,
        description=item.description,
        price=item.price,
        category=_enum_to_value(item.category, Categoria, "category"),
        condition=_enum_to_value(item.condition, CondicaoItem, "condition"),
        image_path=image_path,
        owner_id=owner_id,
    )

    db.add(obj)
    try:
        await db.commit()
    except Exception:
        await db.rollback()
        raise
    await db.refresh(obj)
    return obj

# Define o contexto de criptografia de senha
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)


async def create_user(
    db: AsyncSession,
    user: UserCreate = None,
    email: str = None,
    nome_completo: str = None,
    password: str = None,
    google_id: str = None,
    foto_url: str = None,
    bloco: str = None,
    apartamento: str = None,
    telefone: str = None,
    auth_provider: str = "email",
):
    """
    Cria um novo usuário.
    
    Suporta:
    - Registro tradicional: UserCreate com password
    - Registro Google OAuth: google_id + email + nome_completo
    
    Args:
        db: AsyncSession
        user: UserCreate object (tradicional) - opcional
        email: Email (para OAuth)
        nome_completo: Nome completo (para OAuth)
        password: Senha (apenas tradicional)
        google_id: Google ID (apenas OAuth)
        foto_url: URL da foto de perfil
        bloco: Número do bloco
        apartamento: Número do apartamento
        telefone: Telefone
        auth_provider: "email" ou "google"
    
    Returns:
        User: Novo usuário criado
    """
    
    # Se receber UserCreate, extrair dados
    if user:
        email = user.email
        nome_completo = user.nome_completo
        password = user.password
        bloco = user.bloco
        apartamento = user.apartamento
        telefone = user.telefone
        auth_provider = "email"
    
    # Validar dados obrigatórios
    if not email or not nome_completo:
        raise ValueError("Email e nome_completo são obrigatórios")
    
    # Determinar provider e validar
    if password:
        # Registro tradicional
        hashed_password = get_password_hash(password)
        auth_provider = "email"
    elif google_id:
        # Registro OAuth Google
        hashed_password = None  # Usuários OAuth não têm senha
        auth_provider = "google"
    else:
        raise ValueError("Deve fornecer password (tradicional) ou google_id (OAuth)")
    
    # Criar usuário
    db_user = User(
        email=email,
        hashed_password=hashed_password,
        nome_completo=nome_completo,
        bloco=bloco,
        apartamento=apartamento,
        telefone=telefone,
        google_id=google_id,
        auth_provider=auth_provider,
        foto_url=foto_url,
        tipo_usuario='morador',
        is_admin=False
    )
    
    db.add(db_user)
    await db.commit()
    await db.refresh(db_user)
    return db_user


async def get_current_user_from_token(
    token: str = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db)
) -> User:
    """
    Dependency para obter o usuário autenticado a partir do Bearer Token.
    
    Extrai o token do header Authorization: Bearer <token>,
    verifica e decodifica o JWT, e retorna o usuário correspondente.
    
    Raises:
        HTTPException: Se o token for inválido, expirado ou o usuário não existir
    """
    from app.services.security import verify_token
    
    # Verificar e decodificar token
    payload = verify_token(token)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido ou expirado",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Extrair email do payload
    email = payload.get("sub")
    if not email:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido: email não encontrado",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Buscar usuário no banco
    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuário não encontrado",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Verificar se usuário está ativo
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Usuário inativo",
        )
    
    return user


def _enum_to_value_opt(val, enum_cls=None) -> Optional[str]:
    if val is None:
        return None
    if hasattr(val, "value"):
        return val.value
    if isinstance(val, str):
        if enum_cls is None:
            return val
        try:
            return enum_cls(val).value
        except Exception:
            return val  # deixa a validação do DB/ camada superior decidir
    return str(val)

async def get_item_by_id(db: AsyncSession, item_id: int) -> Optional[Item]:
    res = await db.execute(select(Item).where(Item.id == item_id))
    return res.scalar_one_or_none()

async def update_item(
    db: AsyncSession,
    obj: Item,
    data: ItemUpdate,
    new_image_path: Optional[str] = None,
) -> Item:
    # aplica apenas campos fornecidos
    if data.title is not None:
        obj.title = data.title
    if data.description is not None:
        obj.description = data.description
    if data.price is not None:
        obj.price = data.price
    if data.category is not None:
        obj.category = _enum_to_value_opt(data.category, Categoria)
    if data.condition is not None:
        obj.condition = _enum_to_value_opt(data.condition, CondicaoItem)
    if new_image_path is not None:
        obj.image_path = new_image_path

    try:
        await db.commit()
    except Exception:
        await db.rollback()
        raise
    await db.refresh(obj)
    return obj
