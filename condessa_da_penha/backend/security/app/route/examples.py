"""
Exemplo de como usar AppError para validações de negócio.

AppError permite criar exceções customizadas que são automaticamente
tratadas pelo middleware com respostas padronizadas.
"""

from fastapi import APIRouter, Request
from app.core.errors import AppError
from app.core.rate_limit import limiter
from app.core.config import settings

router = APIRouter()


@router.post("/example/validate-email")
@limiter.limit("10/minute")
async def example_validate_email(request: Request, email: str):
    """
    Exemplo de endpoint que usa AppError para validações de negócio.
    
    Se o email já existe, lança AppError que será tratado automaticamente
    pelo middleware com status 409 (Conflict).
    """
    
    # Simular valida existência de email
    existing_emails = {"admin@example.com", "test@example.com"}
    
    if email in existing_emails:
        # AppError será capturado pelo ErrorHandlerMiddleware
        raise AppError(
            error="email_already_exists",
            detail=f"O email '{email}' já está cadastrado no sistema.",
            status_code=409,  # Conflict
        )
    
    if not "@" in email:
        raise AppError(
            error="invalid_email",
            detail="O email fornecido não é válido.",
            status_code=400,
        )
    
    return {"status": "valid", "email": email}


@router.post("/example/business-rule-violation")
@limiter.limit("5/minute")
async def example_business_rule(request: Request, age: int):
    """
    Exemplo de endpoint que valida regra de negócio.
    
    Se age < 18, lança AppError com status 422 (Unprocessable Entity).
    """
    
    if age < 18:
        raise AppError(
            error="age_restriction",
            detail="Usuário deve ter pelo menos 18 anos para se registrar.",
            status_code=422,
        )
    
    if age > 150:
        raise AppError(
            error="invalid_age",
            detail="Idade informada é inválida.",
            status_code=400,
        )
    
    return {"status": "eligible", "age": age}
