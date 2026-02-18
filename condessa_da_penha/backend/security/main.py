# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import uvicorn
from contextlib import asynccontextmanager
from pathlib import Path
import logging
from sqlalchemy import text
from slowapi.errors import RateLimitExceeded
from starlette.responses import JSONResponse
from datetime import datetime, timezone

from app.core.config import settings
from app.core.rate_limit import limiter, rate_limit_exceeded_handler
from app.services.execution import ErrorHandlerMiddleware
from app.database.setup import engine, Base, SessionLocal
from app.route.homepage.olxique import items
from app.route.homepage.users import router as users_router
from app.route import route as auth
from app.services.crud import create_initial_admin

# ============================================================================
# IMPORTAR TODOS OS MODELOS PARA GARANTIR QUE AS TABELAS SEJAM CRIADAS
# ============================================================================
# Importar módulo de banco de dados que já importa todos os modelos
import app.database  # Isso garante que todos os modelos sejam registrados no Base.metadata

# Importar modelos principais explicitamente para referência
from app.database.homepage.models_home import (
    User, Item, ItemImage, ItemFavorite
)

# Configurar logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Importar rotas dos novos módulos
try:
    from app.route.wefood import restaurants, orders
    wefood_available = True
except ImportError:
    wefood_available = False
    logger.warning("wefood: routes not available")

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan context manager para inicialização e limpeza da aplicação.
    Cria todas as tabelas e o usuário admin inicial automaticamente.
    """
    logger.info("startup: application starting")
    
    try:
        settings.validate_required()

        # Criar enums primeiro (se necessário)
        logger.info("db: creating enums")
        try:
            from app.database.init_enums import create_enums
            await create_enums()
        except Exception as e:
            logger.warning(f"db: enum creation warning: {str(e)}")
        
        # Criar todas as tabelas automaticamente
        logger.info("db: creating tables")
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        logger.info("db: tables created or verified")
        
        # Aplicar migrações (adicionar colunas que faltam)
        try:
            from app.database.migrations import apply_all_migrations
            await apply_all_migrations()
        except Exception as e:
            logger.warning(f"db: migration warning: {str(e)}")
        
        # Listar tabelas criadas
        try:
            async with engine.begin() as conn:
                result = await conn.run_sync(
                    lambda sync_conn: sync_conn.execute(
                        text("SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename")
                    )
                )
                tables = [row[0] for row in result.fetchall()]
                if tables:
                    logger.info(f"db: tables available count={len(tables)}")
                else:
                    logger.warning("db: no tables found")
        except Exception as e:
            logger.warning(f"db: unable to list tables: {str(e)}")
        
    except Exception as e:
        logger.error(f"db: failed to create or verify tables: {str(e)}")
        raise
    
    try:
        # Criar usuário admin inicial
        logger.info("admin: ensure initial admin")
        async with SessionLocal() as db:
            admin_user = await create_initial_admin(db)
            if admin_user:
                logger.info(f"admin: ensured email={admin_user.email}")
            else:
                logger.warning("admin: ensure failed")
    except Exception as e:
        logger.error(f"admin: error ensuring initial admin: {str(e)}")
        # Não interrompe a inicialização se falhar ao criar admin
    
    logger.info("startup: application ready")
    yield
    
    logger.info("shutdown: application stopping")

app = FastAPI(
    title="Condessa da Penha API",
    description="API completa para o ecossistema do Condomínio Condessa da Penha",
    version="5.0.0",
    lifespan=lifespan
)

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, rate_limit_exceeded_handler)
app.add_middleware(ErrorHandlerMiddleware)

# Configurar CORS a partir das variáveis de ambiente
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.get_cors_origins(),
    allow_credentials=settings.CORS_CREDENTIALS,
    allow_methods=settings.get_cors_methods(),
    allow_headers=settings.get_cors_headers(),
)

# Servir arquivos estáticos (uploads)
uploads_path = Path(settings.UPLOAD_DIR)
uploads_path.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# ========== ROTAS ==========

# Autenticação
app.include_router(auth.router, prefix="/auth", tags=["auth"])

# Usuários (Perfil)
app.include_router(users_router, tags=["users"])

# OLXique (Marketplace)
app.include_router(items.router, prefix="/olxique", tags=["olxique"])

# WeFood (Delivery)
if wefood_available:
    app.include_router(restaurants.router, prefix="/wefood", tags=["wefood"])
    app.include_router(orders.router, prefix="/wefood", tags=["wefood"])
    logger.info("wefood: routes loaded")

# TODO: Adicionar rotas Xuittwer, ReclameAli, Informe quando estiverem prontas

@app.get("/")
async def read_root():
    return {
        "message": "Bem-vindo à API Condessa da Penha",
        "version": "5.0.0",
        "modules": {
            "olxique": "active",
            "wefood": "active" if wefood_available else "not_loaded",
            "xuittwer": "coming_soon",
            "reclameali": "coming_soon",
            "informe": "coming_soon"
        }
    }

@app.get("/health")
async def health_check():
    db_ok = True
    db_error = None
    try:
        async with engine.begin() as conn:
            await conn.execute(text("SELECT 1"))
    except Exception as e:
        db_ok = False
        db_error = str(e)

    status = "healthy" if db_ok else "degraded"
    payload = {
        "status": status,
        "version": app.version,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "dependencies": {
            "database": "ok" if db_ok else "error",
        },
    }

    if not db_ok:
        payload["dependencies"]["database_error"] = db_error

    return JSONResponse(status_code=200 if db_ok else 503, content=payload)

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=True,
        log_level="info"
    )
