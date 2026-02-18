from fastapi import Request
from slowapi import Limiter
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address
from starlette.responses import JSONResponse

from app.core.errors import build_error_response


limiter = Limiter(key_func=get_remote_address)


def rate_limit_exceeded_handler(request: Request, exc: RateLimitExceeded) -> JSONResponse:
    return build_error_response(
        request,
        error="rate_limit",
        detail="Muitas requisicoes. Tente novamente mais tarde.",
        status_code=429,
    )
