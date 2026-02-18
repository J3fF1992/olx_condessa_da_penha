"""
Script para criar enums do PostgreSQL antes de criar as tabelas.
Os enums precisam ser criados manualmente no PostgreSQL antes das tabelas.
"""
import logging
from sqlalchemy import text
from app.database.setup import engine

logger = logging.getLogger(__name__)

async def create_enums():
    """
    Cria os enums necessários no PostgreSQL.
    Deve ser executado antes de criar as tabelas.
    """
    async with engine.begin() as conn:
        # Criar enum item_condition se não existir
        await conn.execute(text("""
            DO $$ BEGIN
                CREATE TYPE item_condition AS ENUM (
                    'novo',
                    'seminovo',
                    'usado',
                    'recondicionado',
                    'avariado'
                );
            EXCEPTION
                WHEN duplicate_object THEN null;
            END $$;
        """))
        
        # Criar outros enums se necessário (WeFood, etc)
        # Adicionar aqui conforme necessário
        
        logger.info("db: enums created or verified")
