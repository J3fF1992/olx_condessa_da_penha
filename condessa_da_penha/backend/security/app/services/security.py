from datetime import datetime, timedelta, timezone
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from passlib.context import CryptContext
import logging

# OAuth2PasswordBearer para extrair o token do header Authorization: Bearer <token>
# tokenUrl é usado apenas para documentação Swagger (não afeta a funcionalidade)
oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/auth/login",
    scheme_name="Bearer",
    auto_error=True  # Lança erro automaticamente se token não for fornecido
)

logger = logging.getLogger(__name__)
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verifica se a senha plain corresponde ao hash.
    
    Args:
        plain_password: Senha em texto plano
        hashed_password: Hash da senha armazenado
        
    Returns:
        True se a senha corresponde, False caso contrário
    """
    try:
        # Validar hash antes de verificar
        if not hashed_password or len(hashed_password) == 0:
            logger.warning("Hash de senha vazio ou inválido")
            return False
        
        # Bcrypt tem limite de 72 bytes para senhas
        # Se a senha for muito longa, truncar (não ideal, mas necessário)
        if len(plain_password.encode('utf-8')) > 72:
            logger.warning(f"Senha muito longa ({len(plain_password)} bytes), truncando para 72 bytes")
            plain_password = plain_password[:72]
        
        return pwd_context.verify(plain_password, hashed_password)
    except ValueError as e:
        # Erro comum: senha muito longa ou hash inválido
        logger.error(f"Erro ao verificar senha: {e}")
        return False
    except Exception as e:
        # Outros erros (hash corrompido, etc)
        logger.error(f"Erro inesperado ao verificar senha: {e}")
        return False

def hash_password(plain_password: str) -> str:
    """
    Gera hash da senha usando bcrypt.
    
    Args:
        password: Senha em texto plano
        
    Returns:
        Hash da senha
    """
    # Bcrypt tem limite de 72 bytes para senhas
    # Se a senha for muito longa, truncar (não ideal, mas necessário)
    if len(plain_password.encode('utf-8')) > 72:
        logger.warning(f"Senha muito longa ({len(plain_password)} bytes), truncando para 72 bytes")
        plain_password = plain_password[:72]
    
    return pwd_context.hash(plain_password)

# Alias para compatibilidade
get_password_hash = hash_password


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> dict:
    """
    Cria token JWT com timestamp de expiração.
    
    Args:
        data: Dados a serem codificados no token
        expires_delta: Tempo de expiração (opcional)
        
    Returns:
        Dicionário com access_token e expires_at (em milissegundos)
    """
    to_encode = data.copy()
    
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(minutes=jwt_service.access_token_expire_minutes)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, jwt_service.secret_key, algorithm=jwt_service.algorithm)
    
    # Retorna token e timestamp de expiração em milissegundos (útil para frontend)
    expires_at = int(expire.timestamp() * 1000)
    
    return {
        "access_token": encoded_jwt,
        "token_type": "bearer",
        "expires_at": expires_at
    }

def verify_token(token: str) -> Optional[dict]:
    """
    Verifica e decodifica token JWT.
    
    Args:
        token: Token JWT a ser verificado
        
    Returns:
        Payload do token ou None se inválido
    """
    try:
        payload = jwt.decode(token, jwt_service.secret_key, algorithms=[jwt_service.algorithm])
        return payload
    except JWTError:
        return None

class JWTService:
    def __init__(self, secret_key: str, algorithm: str, access_token_expire_minutes: int):
        self.secret_key = secret_key
        self.algorithm = algorithm
        self.access_token_expire_minutes = access_token_expire_minutes

    def create_jwt(self, data: dict, expiration: timedelta | None = None) -> str:
        """Cria token JWT (método legado - usar create_access_token)"""
        payload = data.copy()
        expire = datetime.now(timezone.utc) + (
            expiration if expiration else timedelta(minutes=self.access_token_expire_minutes)
        )
        payload.update({"exp": expire})
        return jwt.encode(payload, self.secret_key, algorithm=self.algorithm)

    def verify_jwt(self, token: str) -> dict:
        """Verifica token JWT"""
        try:
            return jwt.decode(token, self.secret_key, algorithms=[self.algorithm])
        except JWTError:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Credenciais inválidas ou token expirado",
                headers={"WWW-Authenticate": "Bearer"},
            )

    # Retorna o payload já validado a partir do Bearer Token
    def get_current_user_jwt(self, token: str = Depends(oauth2_scheme)) -> dict:
        return self.verify_jwt(token)

    # (Opcional) helper apenas para obter o token Bearer cru
    @staticmethod
    def get_bearer_token(token: str = Depends(oauth2_scheme)) -> str:
        return token


# Importar settings para usar configurações do .env
from app.core.config import settings

jwt_service = JWTService(
    secret_key=settings.SECRET_KEY,
    algorithm=settings.ALGORITHM,
    access_token_expire_minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES,
)
