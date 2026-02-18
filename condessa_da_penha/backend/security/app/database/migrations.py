"""
Funções para aplicar migrações de banco de dados automaticamente.
Adiciona colunas que faltam nas tabelas existentes.
"""
from sqlalchemy import text
from app.database.setup import engine
import logging

logger = logging.getLogger(__name__)


async def check_table_structure():
    """
    Verifica e exibe a estrutura da tabela moradores.
    Útil para debug e validação.
    """
    try:
        async with engine.begin() as conn:
            result = await conn.execute(text("""
                SELECT column_name, data_type, is_nullable
                FROM information_schema.columns 
                WHERE table_name = 'moradores'
                ORDER BY ordinal_position
            """))
            
            columns = result.fetchall()
            if columns:
                logger.info("schema: moradores columns")
                for col_name, col_type, is_nullable in columns:
                    nullable_str = "NULL" if is_nullable == 'YES' else "NOT NULL"
                    logger.info(f"schema: moradores column={col_name} type={col_type} nullable={nullable_str}")
                logger.info("schema: moradores column_count=" + str(len(columns)))
            else:
                logger.warning("schema: moradores table not found or empty")
                
    except Exception as e:
        logger.warning(f"schema: unable to check structure: {str(e)}")


async def add_user_profile_columns():
    """
    Adiciona colunas foto_url e bio à tabela moradores se não existirem.
    """
    try:
        async with engine.begin() as conn:
            # Verificar se foto_url existe
            result = await conn.execute(text("""
                SELECT column_name 
                FROM information_schema.columns 
                WHERE table_name = 'moradores' AND column_name = 'foto_url'
            """))
            foto_url_exists = result.fetchone() is not None
            
            # Verificar se bio existe
            result = await conn.execute(text("""
                SELECT column_name 
                FROM information_schema.columns 
                WHERE table_name = 'moradores' AND column_name = 'bio'
            """))
            bio_exists = result.fetchone() is not None
            
            # Adicionar foto_url se não existir
            if not foto_url_exists:
                logger.info("migration: add column moradores.foto_url")
                await conn.execute(text("""
                    ALTER TABLE moradores 
                    ADD COLUMN foto_url VARCHAR
                """))
                logger.info("migration: column moradores.foto_url added")
            else:
                logger.info("migration: column moradores.foto_url already exists")
            
            # Adicionar bio se não existir
            if not bio_exists:
                logger.info("migration: add column moradores.bio")
                await conn.execute(text("""
                    ALTER TABLE moradores 
                    ADD COLUMN bio VARCHAR(1000)
                """))
                logger.info("migration: column moradores.bio added")
            else:
                logger.info("migration: column moradores.bio already exists")
                
    except Exception as e:
        logger.error(f"migration: failed to add profile columns: {str(e)}")
        raise


async def add_google_oauth_columns():
    """
    Adiciona colunas google_id e auth_provider à tabela moradores se não existirem.
    Essas colunas são necessárias para suportar autenticação via Google OAuth.
    """
    try:
        async with engine.begin() as conn:
            # Verificar se google_id existe
            result = await conn.execute(text("""
                SELECT column_name 
                FROM information_schema.columns 
                WHERE table_name = 'moradores' AND column_name = 'google_id'
            """))
            google_id_exists = result.fetchone() is not None
            
            # Verificar se auth_provider existe
            result = await conn.execute(text("""
                SELECT column_name 
                FROM information_schema.columns 
                WHERE table_name = 'moradores' AND column_name = 'auth_provider'
            """))
            auth_provider_exists = result.fetchone() is not None
            
            # Verificar se hashed_password é nullable (suporta OAuth)
            result = await conn.execute(text("""
                SELECT is_nullable
                FROM information_schema.columns 
                WHERE table_name = 'moradores' AND column_name = 'hashed_password'
            """))
            hashed_password_nullable = result.fetchone()[0] == 'YES'
            
            # Adicionar google_id se não existir
            if not google_id_exists:
                logger.info("migration: add column moradores.google_id")
                await conn.execute(text("""
                    ALTER TABLE moradores 
                    ADD COLUMN google_id VARCHAR(255) UNIQUE
                """))
                logger.info("migration: create index moradores.google_id")
                await conn.execute(text("""
                    CREATE INDEX idx_moradores_google_id ON moradores(google_id)
                """))
                logger.info("migration: column moradores.google_id added")
            else:
                logger.info("migration: column moradores.google_id already exists")
            
            # Adicionar auth_provider se não existir
            if not auth_provider_exists:
                logger.info("migration: add column moradores.auth_provider")
                await conn.execute(text("""
                    ALTER TABLE moradores 
                    ADD COLUMN auth_provider VARCHAR(50) NOT NULL DEFAULT 'email'
                """))
                logger.info("migration: create index moradores.auth_provider")
                await conn.execute(text("""
                    CREATE INDEX idx_moradores_auth_provider ON moradores(auth_provider)
                """))
                logger.info("migration: column moradores.auth_provider added")
            else:
                logger.info("migration: column moradores.auth_provider already exists")
            
            # Tornar hashed_password nullable se necessário (para usuários OAuth)
            if not hashed_password_nullable:
                logger.info("migration: alter column moradores.hashed_password nullable")
                await conn.execute(text("""
                    ALTER TABLE moradores 
                    ALTER COLUMN hashed_password DROP NOT NULL
                """))
                logger.info("migration: column moradores.hashed_password now nullable")
            else:
                logger.info("migration: column moradores.hashed_password already nullable")
                
    except Exception as e:
        logger.warning(f"migration: google oauth columns warning: {str(e)}")
        # Não interrompe se houver erro - colunas podem já existir


async def apply_all_migrations():
    """
    Aplica todas as migrações necessárias.
    """
    logger.info("migration: apply migrations")
    
    try:
        # Verificar estrutura atual
        await check_table_structure()
        
        # Aplicar migrações
        await add_user_profile_columns()
        await add_google_oauth_columns()
        
        # Verificar estrutura final
        logger.info("schema: final structure")
        await check_table_structure()
        
        logger.info("migration: completed")
    except Exception as e:
        logger.error(f"migration: failed to apply migrations: {str(e)}")
        # Não interrompe a inicialização se falhar
