from ..database.homepage.models_home import User
from app.services.execution import UserCreate
from ..services.crud import get_user_by_email
from ..services.security import jwt_service
from fastapi import APIRouter, Depends, HTTPException, status, Request
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.database.setup import get_db
from datetime import timedelta
from passlib.context import CryptContext
from sqlalchemy import select
from app.core.config import settings
from app.core.rate_limit import limiter


router = APIRouter()

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    return pwd_context.hash(password)


@router.post("/login")
@limiter.limit(settings.RATE_LIMIT_LOGIN)
async def login(
    request: Request,
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
):
    user = await get_user_by_email(db, form_data.username)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciais inválidas"
        )

    # --- CORREÇÃO AQUI ---
    # O campo do modelo agora é `hashed_password`
    if not pwd_context.verify(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciais inválidas"
        )

    access_token_expires = timedelta(minutes=jwt_service.access_token_expire_minutes)
    
    # O campo do modelo `perfil` foi renomeado para `tipo_usuario`
    access_token = jwt_service.create_jwt(
        data={"sub": user.email, "tipo_usuario": user.tipo_usuario},
        expiration=access_token_expires
    )

    return {"access_token": access_token, "token_type": "bearer"}


@router.get("/protected")
async def protected_route(current_user: dict = Depends(jwt_service.get_current_user_jwt)):
    return {"message": "Acesso autorizado", "user": current_user}


@router.post("/register")
@limiter.limit(settings.RATE_LIMIT_REGISTER)
async def register(
    request: Request,
    user_data: UserCreate,
    db: Session = Depends(get_db),
):
    existing_user_email_result = await db.execute(select(User).filter(User.email == user_data.email))
    existing_user_email = existing_user_email_result.scalars().first()
    if existing_user_email:
        raise HTTPException(status_code=400, detail="Email já cadastrado")

    existing_user_nickname_result = await db.execute(select(User).filter(User.nickname == user_data.nickname))
    existing_user_nickname = existing_user_nickname_result.scalars().first()
    if existing_user_nickname:
        raise HTTPException(status_code=400, detail="Nickname já cadastrado")

    new_user = User(
        nome=user_data.nome,
        email=user_data.email,
        senha_hash=hash_password(user_data.password),
        nickname=user_data.nickname,        
        cpf=user_data.cpf.replace(".", "").replace("-", ""),
        telefone="",
        cargo="default",
        departamento="default",
        perfil="user"
    )

    db.add(new_user)
    await db.commit()
    await db.refresh(new_user)

    return {"message": "Usuário criado com sucesso!", "email": new_user.email}