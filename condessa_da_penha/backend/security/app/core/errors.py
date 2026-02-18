from datetime import datetime, timezone
from typing import Any

from fastapi import Request
from pydantic import BaseModel
from starlette.responses import JSONResponse


class AppError(Exception):
    def __init__(self, error: str, detail: Any, status_code: int = 400) -> None:
        self.error = error
        self.detail = detail
        self.status_code = status_code
        super().__init__(str(detail))


class ErrorResponse(BaseModel):
    error: str
    detail: Any
    path: str
    method: str
    timestamp: str


def build_error_response(
    request: Request,
    error: str,
    detail: Any,
    status_code: int,
) -> JSONResponse:
    payload = ErrorResponse(
        error=error,
        detail=detail,
        path=request.url.path,
        method=request.method,
        timestamp=datetime.now(timezone.utc).isoformat(),
    ).model_dump()
    return JSONResponse(status_code=status_code, content=payload)
