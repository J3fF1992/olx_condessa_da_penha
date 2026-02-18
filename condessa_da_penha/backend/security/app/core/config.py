"""
Configurações da aplicação - Carrega variáveis de ambiente do .env
"""
from typing import List
from pydantic_settings import BaseSettings
from pydantic import Field, field_validator
from dotenv import load_dotenv

# Carregar variáveis de ambiente do arquivo .env
load_dotenv()


class Settings(BaseSettings):
    """Configurações da aplicação"""
    
    # ============================================================================
    # DATABASE
    # ============================================================================
    DATABASE_URL: str = Field(
        ...,
        description="URL de conexão com o banco de dados PostgreSQL"
    )
    
    # ============================================================================
    # SERVER
    # ============================================================================
    HOST: str = Field(
        default="127.0.0.1",
        description="Host onde o servidor irá escutar"
    )
    
    PORT: int = Field(
        default=3003,
        description="Porta onde o servidor irá escutar"
    )
    
    # ============================================================================
    # SECURITY
    # ============================================================================
    SECRET_KEY: str = Field(
        ...,
        description="Chave secreta para JWT tokens"
    )
    
    ALGORITHM: str = Field(
        default="HS256",
        description="Algoritmo de criptografia para JWT"
    )
    
    ACCESS_TOKEN_EXPIRE_MINUTES: int = Field(
        default=30,
        description="Tempo de expiração do token JWT em minutos"
    )
    
    # ============================================================================
    # CORS
    # ============================================================================
    CORS_ORIGINS: str = Field(
        default="http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173,http://127.0.0.1:3000",
        description="Origens permitidas para CORS (separadas por vírgula)"
    )
    
    CORS_CREDENTIALS: bool = Field(
        default=True,
        description="Permitir credenciais nas requisições CORS"
    )
    
    CORS_METHODS: str = Field(
        default="GET,POST,PUT,PATCH,DELETE,OPTIONS",
        description="Métodos HTTP permitidos para CORS"
    )
    
    CORS_HEADERS: str = Field(
        default="Authorization,Content-Type,Accept,Origin",
        description="Headers permitidos para CORS"
    )
    
    # ============================================================================
    # ADMIN
    # ============================================================================
    ADMIN_EMAIL: str = Field(
        default="fantasma@condominio.com",
        description="Email do usuário admin inicial"
    )
    
    ADMIN_PASSWORD: str = Field(
        ...,
        description="Senha do usuário admin inicial"
    )

    # ============================================================================
    # GOOGLE OAUTH
    # ============================================================================
    GOOGLE_CLIENT_ID: str = Field(
        default="",
        description="Google OAuth Client ID (leave empty to disable Google OAuth)"
    )
    
    GOOGLE_CLIENT_SECRET: str = Field(
        default="",
        description="Google OAuth Client Secret (leave empty to disable Google OAuth)"
    )

    # ============================================================================
    # DATABASE LOGGING
    # ============================================================================
    SQL_ECHO: bool = Field(
        default=False,
        description="Habilita logs SQL no SQLAlchemy"
    )

    # ============================================================================
    # RATE LIMITING
    # ============================================================================
    RATE_LIMIT_LOGIN: str = Field(
        default="5/minute",
        description="Limite de requisicoes para login"
    )

    RATE_LIMIT_REGISTER: str = Field(
        default="3/minute",
        description="Limite de requisicoes para registro"
    )
    
    # ============================================================================
    # UPLOAD
    # ============================================================================
    UPLOAD_DIR: str = Field(
        default="uploads",
        description="Diretório para upload de arquivos"
    )
    
    MAX_FILE_SIZE: int = Field(
        default=5242880,  # 5MB em bytes
        description="Tamanho máximo de arquivo em bytes"
    )
    
    ALLOWED_IMAGE_EXTENSIONS: List[str] = Field(
        default=[".jpg", ".jpeg", ".png", ".webp", ".gif"],
        description="Extensões de imagem permitidas"
    )
    
    # ============================================================================
    # METHODS
    # ============================================================================
    def get_cors_origins(self) -> List[str]:
        """Retorna lista de origens CORS"""
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]
    
    def get_cors_methods(self) -> List[str]:
        """Retorna lista de métodos CORS"""
        if self.CORS_METHODS == "*":
            return ["*"]
        return [method.strip() for method in self.CORS_METHODS.split(",") if method.strip()]
    
    def get_cors_headers(self) -> List[str]:
        """Retorna lista de headers CORS"""
        if self.CORS_HEADERS == "*":
            return ["*"]
        return [header.strip() for header in self.CORS_HEADERS.split(",") if header.strip()]

    def validate_required(self) -> None:
        """Valida se variaveis criticas foram definidas corretamente."""
        if not self.SECRET_KEY.strip():
            raise RuntimeError("SECRET_KEY nao pode estar vazia")
        if not self.ADMIN_PASSWORD.strip():
            raise RuntimeError("ADMIN_PASSWORD nao pode estar vazia")

    @field_validator("SECRET_KEY")
    @classmethod
    def validate_secret_key(cls, value: str) -> str:
        if not value or not value.strip():
            raise ValueError("SECRET_KEY nao pode estar vazia")
        if value.strip().lower() == "supersecretkey-change-in-production":
            raise ValueError("SECRET_KEY precisa ser alterada")
        return value

    @field_validator("ADMIN_PASSWORD")
    @classmethod
    def validate_admin_password(cls, value: str) -> str:
        if not value or not value.strip():
            raise ValueError("ADMIN_PASSWORD nao pode estar vazia")
        return value
    
    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = True
        extra = "ignore"  # Ignorar variáveis extras no .env que não estão definidas na classe


# Instância global de configurações
settings = Settings()
