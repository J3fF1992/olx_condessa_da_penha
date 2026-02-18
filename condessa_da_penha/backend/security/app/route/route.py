from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status, Request
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.setup import get_db
from app.database.homepage.models_home import User
from app.services.crud import get_user_by_email, create_user
from app.services.execution import UserCreate, GoogleTokenRequest, AuthResponse
from app.services.google_auth import verify_google_token, is_google_oauth_enabled
from app.services.security import jwt_service, create_access_token
from app.core.config import settings
from app.core.rate_limit import limiter
from app.core.errors import AppError

router = APIRouter()

@router.post("/login", response_model=dict)
@limiter.limit(settings.RATE_LIMIT_LOGIN)
async def login(
    request: Request,
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db),
):
    """
    Endpoint de login - autentica usuário e retorna JWT Bearer Token
    
    **Parâmetros:**
    - `username`: Email do usuário
    - `password`: Senha do usuário
    
    **Retorna:**
    - `access_token`: Token JWT para usar em requisições autenticadas
    - `token_type`: Tipo do token (sempre "bearer")
    - `expires_at`: Timestamp de expiração em milissegundos
    
    **Uso do Token:**
    Envie o token no header de requisições protegidas:
    ```
    Authorization: Bearer <access_token>
    ```
    """
    # Buscar usuário por email
    user = await get_user_by_email(db, form_data.username)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email ou senha incorretos",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Validar se usuário foi registrado via Google OAuth
    if hasattr(user, 'auth_provider') and user.auth_provider == "google":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Este usuário foi registrado via Google. Use o endpoint de login Google."
        )
    
    # Verificar se usuário está ativo
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Usuário inativo"
        )

    # Validar senha
    from app.services.security import verify_password
    if not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email ou senha incorretos",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Criar token JWT com expiração
    access_token_expires = timedelta(minutes=jwt_service.access_token_expire_minutes)
    token_data = create_access_token(
        data={
            "sub": user.email,  # Subject (identificador do usuário)
            "tipo_usuario": user.tipo_usuario,  # Tipo de usuário
            "user_id": str(user.id),  # ID do usuário
        },
        expires_delta=access_token_expires,
    )
    
    return token_data



@router.get("/protected")
async def protected_route(current_user: dict = Depends(jwt_service.get_current_user_jwt)):
    return {"message": "Acesso autorizado", "user": current_user}


@router.post("/register", status_code=status.HTTP_201_CREATED)
@limiter.limit(settings.RATE_LIMIT_REGISTER)
async def register(
    request: Request,
    user_data: UserCreate,
    db: AsyncSession = Depends(get_db),
):
    """
    Endpoint de registro - cria novo usuário com email e senha
    
    Valida se o email já existe e cria um novo usuário com senha criptografada.
    
    Nota: Para registrar via Google OAuth, use o endpoint /auth/google/verify
    """
    # Verificar se email já existe
    existing_user = await get_user_by_email(db, user_data.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email já cadastrado"
        )
    
    # Criar novo usuário (sempre como usuário normal, não admin)
    new_user = await create_user(db, user_data)
    
    return {
        "message": "Usuário criado com sucesso!",
        "id": str(new_user.id),
        "email": new_user.email,
        "nome_completo": new_user.nome_completo,
        "is_active": new_user.is_active,
        "is_admin": new_user.is_admin
    }


@router.post("/google/verify", response_model=AuthResponse)
@limiter.limit(settings.RATE_LIMIT_LOGIN)
async def verify_google_login(
    request: Request,
    payload: GoogleTokenRequest,
    db: AsyncSession = Depends(get_db),
):
    """
    Endpoint de login via Google OAuth - verifica token e faz login ou cria novo usuário
    
    **Parâmetros:**
    - `google_token`: Token de acesso retornado pelo Google OAuth
    - `bloco`: (Opcional) Bloco do condomínio
    - `apartamento`: (Opcional) Número do apartamento
    - `telefone`: (Opcional) Telefone do usuário
    
    **Retorna:**
    - `access_token`: Token JWT para usar em requisições autenticadas
    - `token_type`: Tipo do token (sempre "bearer")
    - `user_id`: ID do usuário
    - `email`: Email do usuário
    - `nome_completo`: Nome completo do usuário
    - `is_admin`: Se é administrador
    
    **Uso do Token:**
    Envie o token no header de requisições protegidas:
    ```
    Authorization: Bearer <access_token>
    ```
    """
    # Validar se Google OAuth está habilitado
    if not is_google_oauth_enabled():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Google OAuth não está configurado"
        )
    
    try:
        # Verificar token com Google
        google_data = await verify_google_token(payload.google_token)
    except AppError as e:
        raise HTTPException(
            status_code=e.status_code,
            detail=e.detail
        )
    
    # Procurar usuário existente por google_id ou email
    existing_user = None
    
    # Tentar encontrar por google_id
    stmt = select(User).where(User.google_id == google_data.google_id)
    result = await db.execute(stmt)
    existing_user = result.scalar_one_or_none()
    
    # Se não encontrou por google_id, procurar por email
    if not existing_user:
        existing_user = await get_user_by_email(db, google_data.email)
    
    # Se usuário existe
    if existing_user:
        # Validar que é um usuário Google (ou fazer migração)
        if hasattr(existing_user, 'auth_provider') and existing_user.auth_provider == "email":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Este email já está registrado de forma tradicional. Faça login com sua senha."
            )
        
        user = existing_user
        message = "Login com sucesso!"
    else:
        # Criar novo usuário
        try:
            user = await create_user(
                db,
                email=google_data.email,
                nome_completo=google_data.nome_completo,
                google_id=google_data.google_id,
                foto_url=google_data.foto_url,
                bloco=payload.bloco,
                apartamento=payload.apartamento,
                telefone=payload.telefone,
                auth_provider="google"
            )
            message = "Usuário criado e autenticado com sucesso!"
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Erro ao criar usuário: {str(e)}"
            )
    
    # Verificar se usuário está ativo
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Usuário inativo"
        )
    
    # Criar token JWT
    access_token_expires = timedelta(minutes=jwt_service.access_token_expire_minutes)
    token_data = create_access_token(
        data={
            "sub": user.email,
            "tipo_usuario": user.tipo_usuario if hasattr(user, 'tipo_usuario') else "user",
            "user_id": str(user.id),
            "auth_provider": getattr(user, 'auth_provider', 'email'),
        },
        expires_delta=access_token_expires,
    )
    
    return AuthResponse(
        access_token=token_data.get("access_token"),
        token_type=token_data.get("token_type", "bearer"),
        user_id=str(user.id),
        email=user.email,
        nome_completo=user.nome_completo,
        is_admin=user.is_admin
    )