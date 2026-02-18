# app/database/schemas/wefood/schemas.py
from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from datetime import datetime
from uuid import UUID

# ------------ CATEGORY ------------
class CategoryResponse(BaseModel):
    id: int
    name: str
    slug: str
    icon: Optional[str] = None
    
    model_config = ConfigDict(from_attributes=True)


# ------------ RESTAURANT ------------
class RestaurantListResponse(BaseModel):
    id: int
    name: str
    image: Optional[str] = None
    rating: float
    delivery_time: str
    delivery_fee: float
    is_open: bool
    categories: List[CategoryResponse] = []
    
    model_config = ConfigDict(from_attributes=True)


class RestaurantDetailResponse(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    image: Optional[str] = None
    banner: Optional[str] = None
    rating: float
    total_reviews: int
    delivery_time: str
    delivery_fee: float
    min_order: float
    is_open: bool
    opening_hours: Optional[str] = None
    categories: List[CategoryResponse] = []
    
    model_config = ConfigDict(from_attributes=True)


# ------------ MENU ITEM ------------
class MenuItemResponse(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    price: float
    image: Optional[str] = None
    is_available: bool = True
    
    model_config = ConfigDict(from_attributes=True)


class MenuSectionResponse(BaseModel):
    name: str
    items: List[MenuItemResponse]


class MenuResponse(BaseModel):
    sections: List[MenuSectionResponse]


# ------------ ORDER ------------
class OrderItemCreate(BaseModel):
    menu_item_id: int
    quantity: int = Field(..., gt=0)
    notes: Optional[str] = None


class OrderCreate(BaseModel):
    restaurant_id: int
    items: List[OrderItemCreate] = Field(..., min_length=1)
    delivery_address: str = Field(..., min_length=5)
    delivery_notes: Optional[str] = None
    payment_method: str  # pix, credit_card, debit_card, cash


class OrderItemResponse(BaseModel):
    id: int
    menu_item_id: int
    name: str  # Nome do item no momento do pedido
    quantity: int
    unit_price: float
    subtotal: float
    notes: Optional[str] = None
    
    model_config = ConfigDict(from_attributes=True)


class OrderResponse(BaseModel):
    id: UUID
    restaurant_id: int
    restaurant_name: str
    status: str
    subtotal: float
    delivery_fee: float
    total: float
    delivery_address: str
    payment_method: str
    estimated_time: Optional[str] = None
    items: List[OrderItemResponse] = []
    created_at: datetime
    confirmed_at: Optional[datetime] = None
    delivered_at: Optional[datetime] = None
    
    model_config = ConfigDict(from_attributes=True)


class OrderListResponse(BaseModel):
    id: UUID
    restaurant_name: str
    restaurant_image: Optional[str] = None
    status: str
    total: float
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

