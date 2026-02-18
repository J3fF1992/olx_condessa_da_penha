from datetime import datetime
import time
from starlette.middleware.base import BaseHTTPMiddleware
import json
from starlette.requests import Request
from app.utils.logger import log_info, log_error
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, validator
import contextvars
from typing import Optional
from app.core.config import settings
from fastapi import HTTPException
from fastapi.exceptions import RequestValidationError
from slowapi.errors import RateLimitExceeded
from app.core.errors import AppError, build_error_response


current_user = contextvars.ContextVar("current_user", default=None)

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    nome_completo: str
    bloco: str
    apartamento: str
    telefone: Optional[str] = None

    @validator('bloco')
    def validate_bloco(cls, v):
        try:
            bloco_numero = int(v)
            if not 1 <= bloco_numero <= 7:
                raise ValueError('O número do bloco deve ser entre 1 e 7.')
        except ValueError:
            raise ValueError('O bloco deve ser um número válido.')
        return v

# Esquema para a resposta da API ao criar/obter um usuário
class UserResponse(BaseModel):
    id: str
    email: EmailStr
    nome_completo: str
    bloco: str
    apartamento: str
    telefone: Optional[str] = None
    tipo_usuario: str
    is_active: bool
    is_admin: bool
    
    class Config:
        from_attributes = True

# Esquema para login do usuário
class UserLogin(BaseModel):
    email: EmailStr
    password: str


# ============================================================================
# GOOGLE OAUTH SCHEMAS
# ============================================================================

class GoogleTokenRequest(BaseModel):
    """Solicitação de autenticação via Google OAuth"""
    google_token: str
    bloco: Optional[str] = None
    apartamento: Optional[str] = None
    telefone: Optional[str] = None


class GoogleUserData(BaseModel):
    """Dados do usuário fornecidos pelo Google"""
    email: EmailStr
    nome_completo: str
    google_id: str
    foto_url: Optional[str] = None


class UserCreateGoogle(BaseModel):
    """Schema para criar usuário via Google OAuth"""
    email: EmailStr
    nome_completo: str
    google_id: str
    foto_url: Optional[str] = None
    bloco: Optional[str] = None
    apartamento: Optional[str] = None
    telefone: Optional[str] = None
    auth_provider: str = "google"

    class Config:
        from_attributes = True


class AuthResponse(BaseModel):
    """Resposta padrão de autenticação (login/register)"""
    access_token: str
    token_type: str = "bearer"
    user_id: str
    email: str
    nome_completo: str
    is_admin: bool

    class Config:
        from_attributes = True


class UserTracerMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        start_time = time.time()
        auth_header = request.headers.get("Authorization")
        user = None

        if auth_header and auth_header.startswith("Bearer "):
            token = auth_header.split(" ")[1]
            try:
                user = jwt_service.get_current_user_jwt(token)
                current_user.set(user)
            except Exception as e:
                log_error(f"Erro ao obter usuário: {str(e)}")

        client_ip = request.client.host
        user_agent = request.headers.get("User-Agent", "Desconhecido")

        response = await call_next(request)
        process_time = time.time() - start_time

        log_data = {
            "timestamp": time.strftime("%Y-%m-%d %H:%M:%S", time.gmtime()),
            "user": user if user else "Não autenticado",
            "ip": client_ip,
            "user_agent": user_agent,
            "method": request.method,
            "url": str(request.url),
            "status_code": response.status_code,
            "process_time": f"{process_time:.4f}"
        }

        log_info(json.dumps(log_data, ensure_ascii=False))
        return response
        

class CORSMiddlewarePage(CORSMiddleware):
    """
    Middleware to handle Cross-Origin Resource Sharing (CORS) settings.

    This middleware configures CORS policies for the application, allowing
    specific origins, methods, and headers to interact with the API.
    """
    def __init__(self, app):
        super().__init__(
            app,
            allow_origins=settings.get_cors_origins(),
            allow_credentials=settings.CORS_CREDENTIALS,
            allow_methods=settings.get_cors_methods(),
            allow_headers=settings.get_cors_headers(),
            expose_headers=["Access-Control-Allow-Origin"]
        )


class ErrorHandlerMiddleware(BaseHTTPMiddleware):
    """
    Middleware para tratamento centralizado de erros.
    
    Captura todas as exceções não tratadas durante o processamento
    das requisições e retorna uma resposta de erro padronizada.
    """
    async def dispatch(self, request: Request, call_next):
        try:            
            response = await call_next(request)
            return response
        except RateLimitExceeded as e:
            log_error(
                json.dumps(
                    {
                        "error": "rate_limit",
                        "path": request.url.path,
                        "method": request.method,
                        "detail": str(e),
                    },
                    ensure_ascii=True,
                )
            )
            return build_error_response(
                request,
                error="rate_limit",
                detail="Muitas requisicoes. Tente novamente mais tarde.",
                status_code=429,
            )
        except RequestValidationError as e:
            log_error(
                json.dumps(
                    {
                        "error": "validation_error",
                        "path": request.url.path,
                        "method": request.method,
                        "detail": e.errors(),
                    },
                    ensure_ascii=True,
                )
            )
            return build_error_response(
                request,
                error="validation_error",
                detail=e.errors(),
                status_code=422,
            )
        except HTTPException as e:
            log_error(
                json.dumps(
                    {
                        "error": "http_error",
                        "path": request.url.path,
                        "method": request.method,
                        "detail": e.detail,
                        "status_code": e.status_code,
                    },
                    ensure_ascii=True,
                )
            )
            return build_error_response(
                request,
                error="http_error",
                detail=e.detail,
                status_code=e.status_code,
            )
        except AppError as e:
            log_error(
                json.dumps(
                    {
                        "error": e.error,
                        "path": request.url.path,
                        "method": request.method,
                        "detail": e.detail,
                        "status_code": e.status_code,
                    },
                    ensure_ascii=True,
                )
            )
            return build_error_response(
                request,
                error=e.error,
                detail=e.detail,
                status_code=e.status_code,
            )
        except Exception as e:
            log_error(
                json.dumps(
                    {
                        "error": "internal_error",
                        "path": request.url.path,
                        "method": request.method,
                        "detail": str(e),
                    },
                    ensure_ascii=True,
                )
            )
            return build_error_response(
                request,
                error="internal_error",
                detail="Erro interno no servidor",
                status_code=500,
            )


class ExecutionTimerMiddleware(BaseHTTPMiddleware):
    """
    Middleware para medição de tempo de execução.
    
    Registra o tempo total de processamento de cada requisição,
    incluindo timestamp de início e duração total.
    """
    async def dispatch(self, request: Request, call_next):
        start_time = time.time()
        request_timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        response = await call_next(request)
        duration = time.time() - start_time

        log_info(
            f"[TIMER] {request.url} | Início: {request_timestamp} | Tempo total: {duration:.4f}")
        return response


class RequestLoggerMiddleware(BaseHTTPMiddleware):
    """
    Middleware para logging detalhado de requisições.
    
    Registra informações detalhadas sobre cada requisição:
    - Método HTTP
    - URL
    - Timestamp de início
    - Status code da resposta
    - Tempo de processamento
    """
    async def dispatch(self, request: Request, call_next):
        start_time = time.time()
        request_timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        response = await call_next(request)
        process_time = time.time() - start_time

        log_info(
            f"[REQ] {request.method} {request.url} | Início: {request_timestamp} | Status: {response.status_code} | Tempo: {process_time:.4f}")
        return response