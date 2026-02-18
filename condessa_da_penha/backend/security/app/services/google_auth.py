"""
Serviço de autenticação Google OAuth 2.0.

Verifica tokens do Google e extrai dados do usuário.
"""

import httpx
from app.core.config import settings
from app.services.execution import GoogleUserData
from app.core.errors import AppError
import logging

logger = logging.getLogger(__name__)

# URL para verificar tokens do Google
GOOGLE_TOKEN_INFO_URL = "https://www.googleapis.com/oauth2/v1/tokeninfo"
GOOGLE_USERINFO_URL = "https://www.googleapis.com/oauth2/v1/userinfo"


async def verify_google_token(access_token: str) -> GoogleUserData:
    """
    Verifica token de acesso do Google e obtém dados do usuário.
    
    Args:
        access_token: Token JWT do Google fornecido pelo frontend
        
    Returns:
        GoogleUserData com email, nome, foto, e google_id
        
    Raises:
        AppError: Se token inválido ou Google API indisponível
    """
    
    if not settings.GOOGLE_CLIENT_ID or not settings.GOOGLE_CLIENT_SECRET:
        raise AppError(
            error="google_oauth_disabled",
            detail="Google OAuth não está configurado neste servidor",
            status_code=501,
        )
    
    try:
        async with httpx.AsyncClient() as client:
            # Primeiro, verificar se o token é válido
            headers = {"Authorization": f"Bearer {access_token}"}
            response = await client.get(
                GOOGLE_USERINFO_URL,
                headers=headers,
                timeout=10.0,
            )
            
            if response.status_code != 200:
                logger.warning(f"Google token verification failed: {response.status_code}")
                raise AppError(
                    error="invalid_google_token",
                    detail="Token do Google inválido ou expirado",
                    status_code=401,
                )
            
            data = response.json()
            
            # Validar dados obrigatórios
            if not data.get("email"):
                raise AppError(
                    error="invalid_google_response",
                    detail="Google não forneceu email",
                    status_code=400,
                )
            
            if not data.get("id"):
                raise AppError(
                    error="invalid_google_response",
                    detail="Google não forneceu ID único",
                    status_code=400,
                )
            
            # Extrair dados do usuário
            return GoogleUserData(
                email=data["email"],
                nome_completo=data.get("name", data["email"].split("@")[0]),
                google_id=data["id"],
                foto_url=data.get("picture"),
            )
    
    except httpx.HTTPError as e:
        logger.error(f"HTTP error verifying Google token: {str(e)}")
        raise AppError(
            error="google_verification_error",
            detail="Erro ao verificar autenticação com Google",
            status_code=503,
        )
    except Exception as e:
        logger.error(f"Unexpected error verifying Google token: {str(e)}")
        raise AppError(
            error="google_verification_error",
            detail="Erro ao verificar autenticação com Google",
            status_code=500,
        )


def is_google_oauth_enabled() -> bool:
    """Verifica se Google OAuth está habilitado."""
    return bool(settings.GOOGLE_CLIENT_ID and settings.GOOGLE_CLIENT_SECRET)
