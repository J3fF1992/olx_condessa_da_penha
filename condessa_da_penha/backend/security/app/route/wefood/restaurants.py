# app/route/wefood/restaurants.py
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_, func
from sqlalchemy.orm import selectinload

from app.database.setup import get_db
from app.database.wefood.models_wefood import Restaurant, MenuItem, RestaurantCategory
from app.database.schemas.wefood.schemas import (
    RestaurantListResponse, RestaurantDetailResponse, MenuResponse,
    MenuSectionResponse, MenuItemResponse, CategoryResponse
)
from app.services.crud import get_current_user_from_token

router = APIRouter(prefix="/restaurants", tags=["wefood-restaurants"])


# ------------ LIST RESTAURANTS ------------
@router.get("/", response_model=List[RestaurantListResponse])
async def list_restaurants(
    category: Optional[str] = None,
    is_open: Optional[bool] = None,
    search: Optional[str] = None,
    limit: int = Query(20, ge=1, le=50),
    offset: int = Query(0, ge=0),
    db: AsyncSession = Depends(get_db),
):
    """Lista restaurantes com filtros opcionais"""
    stmt = select(Restaurant).options(selectinload(Restaurant.categories))
    
    # Filtro de status ativo
    stmt = stmt.where(Restaurant.is_active == True)
    
    # Filtro de aberto/fechado
    if is_open is not None:
        stmt = stmt.where(Restaurant.is_open == is_open)
    
    # Filtro de categoria
    if category:
        stmt = stmt.join(Restaurant.categories).where(RestaurantCategory.slug == category)
    
    # Busca por nome
    if search:
        search_term = f"%{search}%"
        stmt = stmt.where(Restaurant.name.ilike(search_term))
    
    # Ordenação (por rating descendente)
    stmt = stmt.order_by(Restaurant.rating.desc(), Restaurant.name.asc())
    
    # Paginação
    stmt = stmt.offset(offset).limit(limit)
    
    result = await db.execute(stmt)
    restaurants = result.scalars().all()
    
    return [RestaurantListResponse.model_validate(r) for r in restaurants]


# ------------ GET RESTAURANT DETAIL ------------
@router.get("/{restaurant_id}", response_model=RestaurantDetailResponse)
async def get_restaurant(
    restaurant_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Detalhes de um restaurante específico"""
    stmt = select(Restaurant).options(
        selectinload(Restaurant.categories)
    ).where(
        Restaurant.id == restaurant_id,
        Restaurant.is_active == True
    )
    
    result = await db.execute(stmt)
    restaurant = result.scalar_one_or_none()
    
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurante não encontrado")
    
    return RestaurantDetailResponse.model_validate(restaurant)


# ------------ GET RESTAURANT MENU ------------
@router.get("/{restaurant_id}/menu", response_model=MenuResponse)
async def get_restaurant_menu(
    restaurant_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Retorna o cardápio completo do restaurante organizado por seções"""
    
    # Verificar se restaurante existe
    restaurant_stmt = select(Restaurant).where(
        Restaurant.id == restaurant_id,
        Restaurant.is_active == True
    )
    restaurant_result = await db.execute(restaurant_stmt)
    restaurant = restaurant_result.scalar_one_or_none()
    
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurante não encontrado")
    
    # Buscar itens do menu
    menu_stmt = select(MenuItem).where(
        MenuItem.restaurant_id == restaurant_id
    ).order_by(MenuItem.section, MenuItem.order, MenuItem.name)
    
    result = await db.execute(menu_stmt)
    menu_items = result.scalars().all()
    
    # Organizar por seções
    sections_dict = {}
    for item in menu_items:
        section_name = item.section or "Outros"
        if section_name not in sections_dict:
            sections_dict[section_name] = []
        sections_dict[section_name].append(MenuItemResponse.model_validate(item))
    
    # Converter para lista de seções
    sections = [
        MenuSectionResponse(name=section_name, items=items)
        for section_name, items in sections_dict.items()
    ]
    
    return MenuResponse(sections=sections)


# ------------ GET CATEGORIES ------------
@router.get("/categories/all", response_model=List[CategoryResponse])
async def list_categories(
    db: AsyncSession = Depends(get_db),
):
    """Lista todas as categorias de restaurantes"""
    stmt = select(RestaurantCategory).order_by(RestaurantCategory.name)
    result = await db.execute(stmt)
    categories = result.scalars().all()
    
    return [CategoryResponse.model_validate(c) for c in categories]

