# app/database/homepage/models_home.py
import uuid
import enum
from sqlalchemy import (
    Column, String, Float, DateTime, ForeignKey, Integer, Index, Boolean, text
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from sqlalchemy import Enum as SAEnum

from app.database.setup import Base  # ajuste o caminho se necessário

# ------------ USER ------------
class User(Base):
    __tablename__ = "moradores"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=True)  # Nullable para usuários OAuth

    bloco = Column(String, nullable=True)
    apartamento = Column(String, nullable=True)
    telefone = Column(String, nullable=True)

    tipo_usuario = Column(String, nullable=False, server_default="morador")
    nome_completo = Column(String, nullable=False)
    
    # OAuth Support
    google_id = Column(String, unique=True, nullable=True, index=True)
    auth_provider = Column(String, nullable=False, server_default="email")  # "email" ou "google"

    # Campos de perfil adicionados
    foto_url = Column(String, nullable=True)  # URL da foto de perfil
    bio = Column(String(1000), nullable=True)  # Bio/descrição do morador

    is_active = Column(Boolean, nullable=False, server_default=text("true"))
    is_admin  = Column(Boolean, nullable=False, server_default=text("false"))

    data_criacao     = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    data_atualizacao = Column(DateTime(timezone=True), onupdate=func.now())

    # relação com Item
    items = relationship("Item", back_populates="owner", cascade="all, delete-orphan")


# ------------ ITEM ------------
class ItemCondition(enum.Enum):
    novo = "novo"
    seminovo = "seminovo"
    usado = "usado"
    recondicionado = "recondicionado"
    avariado = "avariado"

class Item(Base):
    __tablename__ = "items"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False, index=True)
    description = Column(String(500), nullable=False)
    price = Column(Float, nullable=False)    

    category = Column(String(64), nullable=False, server_default="outros", index=True)
    condition = Column(
        SAEnum(ItemCondition, name="item_condition"),
        nullable=False,
        default=ItemCondition.usado.value,               # default no ORM
        server_default=text("'usado'::item_condition"),  # default no Postgres
    )

    image_path = Column(String, nullable=False)
    views_count = Column(Integer, nullable=False, server_default=text("0"))
    is_active = Column(Boolean, nullable=False, server_default=text("true"))
    contact_whatsapp = Column(String(20), nullable=True)
    contact_internal = Column(Boolean, nullable=False, server_default=text("true"))
    
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    owner_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False)
    owner    = relationship("User", back_populates="items")
    
    # relacionamento com múltiplas imagens
    images = relationship("ItemImage", back_populates="item", cascade="all, delete-orphan")
    favorites = relationship("ItemFavorite", back_populates="item", cascade="all, delete-orphan")

    __table_args__ = (
        Index("ix_items_owner_created", "owner_id", "created_at"),
        Index("ix_items_category_created", "category", "created_at"),
    )


# ------------ ITEM IMAGES (múltiplas fotos) ------------
class ItemImage(Base):
    __tablename__ = "olxique_images"

    id = Column(Integer, primary_key=True, index=True)
    item_id = Column(Integer, ForeignKey("items.id"), nullable=False, index=True)
    image_path = Column(String, nullable=False)
    order = Column(Integer, nullable=False, server_default=text("0"))
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    item = relationship("Item", back_populates="images")

    __table_args__ = (
        Index("ix_itemimages_item_order", "item_id", "order"),
    )


# ------------ FAVORITES ------------
class ItemFavorite(Base):
    __tablename__ = "olxique_favorites"

    id = Column(Integer, primary_key=True, index=True)
    item_id = Column(Integer, ForeignKey("items.id"), nullable=False, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    item = relationship("Item", back_populates="favorites")
    user = relationship("User")

    __table_args__ = (
        Index("ix_favorites_user_created", "user_id", "created_at"),
        Index("ix_favorites_unique", "user_id", "item_id", unique=True),
    )
