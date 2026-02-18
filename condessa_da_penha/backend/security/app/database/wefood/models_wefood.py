# app/database/wefood/models_wefood.py
import uuid
import enum
from sqlalchemy import (
    Column, String, Float, DateTime, ForeignKey, Integer, Index, Boolean, Text, text, Time
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from sqlalchemy import Enum as SAEnum

from app.database.setup import Base

# ------------ ENUMS ------------
class OrderStatus(enum.Enum):
    pending = "pending"              # Aguardando confirmação
    confirmed = "confirmed"          # Confirmado
    preparing = "preparing"          # Preparando
    ready = "ready"                  # Pronto para entrega
    out_for_delivery = "out_for_delivery"  # Saiu para entrega
    delivered = "delivered"          # Entregue
    cancelled = "cancelled"          # Cancelado

class PaymentMethod(enum.Enum):
    pix = "pix"
    credit_card = "credit_card"
    debit_card = "debit_card"
    cash = "cash"


# ------------ RESTAURANT CATEGORY ------------
class RestaurantCategory(Base):
    __tablename__ = "wefood_categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), nullable=False, unique=True)
    slug = Column(String(50), nullable=False, unique=True, index=True)
    icon = Column(String(10), nullable=True)  # Emoji
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    # Relacionamentos
    restaurants = relationship("Restaurant", secondary="restaurant_categories", back_populates="categories")


# ------------ RESTAURANT ------------
class Restaurant(Base):
    __tablename__ = "wefood_restaurants"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    description = Column(Text, nullable=True)
    image = Column(String, nullable=True)
    banner = Column(String, nullable=True)
    
    # Localização
    address = Column(String(200), nullable=True)
    
    # Avaliações
    rating = Column(Float, nullable=False, server_default=text("0"))
    total_reviews = Column(Integer, nullable=False, server_default=text("0"))
    
    # Operação
    delivery_time = Column(String(20), nullable=False, server_default="30-40 min")  # Ex: "30-40 min"
    delivery_fee = Column(Float, nullable=False, server_default=text("5.00"))
    min_order = Column(Float, nullable=False, server_default=text("0"))
    is_open = Column(Boolean, nullable=False, server_default=text("true"))
    
    # Horários (simplificado)
    opening_hours = Column(String(50), nullable=True)  # Ex: "10:00-22:00"
    
    # Admin
    owner_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=True)
    is_active = Column(Boolean, nullable=False, server_default=text("true"))
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relacionamentos
    menu_items = relationship("MenuItem", back_populates="restaurant", cascade="all, delete-orphan")
    orders = relationship("Order", back_populates="restaurant")
    categories = relationship("RestaurantCategory", secondary="restaurant_categories", back_populates="restaurants")

    __table_args__ = (
        Index("ix_restaurants_rating", "rating"),
        Index("ix_restaurants_is_open", "is_open"),
    )


# ------------ RESTAURANT CATEGORIES (Many-to-Many) ------------
from sqlalchemy import Table

restaurant_categories = Table(
    'restaurant_categories',
    Base.metadata,
    Column('restaurant_id', Integer, ForeignKey('wefood_restaurants.id', ondelete='CASCADE'), primary_key=True),
    Column('category_id', Integer, ForeignKey('wefood_categories.id', ondelete='CASCADE'), primary_key=True)
)


# ------------ MENU ITEM ------------
class MenuItem(Base):
    __tablename__ = "wefood_menu_items"

    id = Column(Integer, primary_key=True, index=True)
    restaurant_id = Column(Integer, ForeignKey("wefood_restaurants.id"), nullable=False, index=True)
    
    name = Column(String(100), nullable=False)
    description = Column(Text, nullable=True)
    price = Column(Float, nullable=False)
    image = Column(String, nullable=True)
    
    # Organização
    section = Column(String(50), nullable=True)  # Ex: "Entradas", "Pratos Principais"
    order = Column(Integer, nullable=False, server_default=text("0"))
    
    # Disponibilidade
    is_available = Column(Boolean, nullable=False, server_default=text("true"))
    
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    # Relacionamentos
    restaurant = relationship("Restaurant", back_populates="menu_items")
    order_items = relationship("OrderItem", back_populates="menu_item")

    __table_args__ = (
        Index("ix_menu_items_restaurant_section", "restaurant_id", "section"),
    )


# ------------ ORDER ------------
class Order(Base):
    __tablename__ = "wefood_orders"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    
    restaurant_id = Column(Integer, ForeignKey("wefood_restaurants.id"), nullable=False, index=True)
    customer_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False, index=True)
    
    # Status
    status = Column(
        SAEnum(OrderStatus, name="order_status"),
        nullable=False,
        default=OrderStatus.pending.value,
        server_default=text("'pending'::order_status")
    )
    
    # Valores
    subtotal = Column(Float, nullable=False)
    delivery_fee = Column(Float, nullable=False)
    total = Column(Float, nullable=False)
    
    # Entrega
    delivery_address = Column(String(200), nullable=False)
    delivery_notes = Column(Text, nullable=True)
    
    # Pagamento
    payment_method = Column(
        SAEnum(PaymentMethod, name="payment_method"),
        nullable=False
    )
    
    # Timestamps
    estimated_time = Column(String(20), nullable=True)  # Ex: "30-40 min"
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    confirmed_at = Column(DateTime(timezone=True), nullable=True)
    delivered_at = Column(DateTime(timezone=True), nullable=True)

    # Relacionamentos
    restaurant = relationship("Restaurant", back_populates="orders")
    customer = relationship("User")
    items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")

    __table_args__ = (
        Index("ix_orders_customer_created", "customer_id", "created_at"),
        Index("ix_orders_status", "status"),
    )


# ------------ ORDER ITEM ------------
class OrderItem(Base):
    __tablename__ = "wefood_order_items"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(UUID(as_uuid=True), ForeignKey("wefood_orders.id", ondelete="CASCADE"), nullable=False, index=True)
    menu_item_id = Column(Integer, ForeignKey("wefood_menu_items.id"), nullable=False)
    
    quantity = Column(Integer, nullable=False)
    unit_price = Column(Float, nullable=False)  # Preço no momento do pedido
    subtotal = Column(Float, nullable=False)  # quantity * unit_price
    
    notes = Column(Text, nullable=True)  # Observações (ex: "sem cebola")

    # Relacionamentos
    order = relationship("Order", back_populates="items")
    menu_item = relationship("MenuItem", back_populates="order_items")

