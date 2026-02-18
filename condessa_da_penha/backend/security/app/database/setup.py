from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from sqlalchemy import text

# Usar configurações centralizadas
from app.core.config import settings

# Usar DATABASE_URL das configurações
DATABASE_URL = settings.DATABASE_URL
if not DATABASE_URL:
    raise EnvironmentError("Variável de ambiente 'DATABASE_URL' não encontrada no .env")

# Use create_async_engine para conexões assíncronas
engine = create_async_engine(DATABASE_URL, echo=settings.SQL_ECHO)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
    class_=AsyncSession # Usar AsyncSession para sessões assíncronas
)
Base = declarative_base()


async def get_db(): # Função geradora também deve ser assíncrona
    async with SessionLocal() as db: # Usar async with para a sessão
        try:
            yield db
        finally:
            await db.close() # Fechar a sessão de forma assíncrona


# Adicione esta nova função para criar as tabelas
async def create_db_tables():
    """
    Cria as tabelas no banco de dados de forma assíncrona.
    """
    async with engine.begin() as conn:
        # Chama run_sync para executar a chamada síncrona create_all
        await conn.run_sync(Base.metadata.create_all)
    print("Tabelas criadas com sucesso.")