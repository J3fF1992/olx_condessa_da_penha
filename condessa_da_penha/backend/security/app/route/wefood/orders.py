# app/route/wefood/orders.py
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from datetime import datetime

from app.database.setup import get_db
from app.database.homepage.models_home import User
from app.database.wefood.models_wefood import (
    Restaurant, MenuItem, Order, OrderItem, OrderStatus, PaymentMethod
)
from app.database.schemas.wefood.schemas import (
    OrderCreate, OrderResponse, OrderListResponse, OrderItemResponse
)
from app.services.crud import get_current_user_from_token

router = APIRouter(prefix="/orders", tags=["wefood-orders"])


# ------------ CREATE ORDER ------------
@router.post("/", response_model=OrderResponse, status_code=status.HTTP_201_CREATED)
async def create_order(
    order_data: OrderCreate,
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    """Criar novo pedido"""
    
    # 1. Verificar se restaurante existe e está aberto
    restaurant_stmt = select(Restaurant).where(
        Restaurant.id == order_data.restaurant_id,
        Restaurant.is_active == True
    )
    restaurant_result = await db.execute(restaurant_stmt)
    restaurant = restaurant_result.scalar_one_or_none()
    
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurante não encontrado")
    
    if not restaurant.is_open:
        raise HTTPException(status_code=400, detail="Restaurante fechado no momento")
    
    # 2. Buscar itens do menu e calcular valores
    menu_item_ids = [item.menu_item_id for item in order_data.items]
    menu_items_stmt = select(MenuItem).where(
        MenuItem.id.in_(menu_item_ids),
        MenuItem.restaurant_id == order_data.restaurant_id,
        MenuItem.is_available == True
    )
    menu_items_result = await db.execute(menu_items_stmt)
    menu_items = {item.id: item for item in menu_items_result.scalars().all()}
    
    # Verificar se todos os itens existem
    if len(menu_items) != len(menu_item_ids):
        raise HTTPException(status_code=400, detail="Alguns itens não estão disponíveis")
    
    # 3. Calcular totais
    subtotal = 0
    order_items = []
    
    for item_data in order_data.items:
        menu_item = menu_items[item_data.menu_item_id]
        item_subtotal = menu_item.price * item_data.quantity
        subtotal += item_subtotal
        
        order_items.append({
            'menu_item_id': menu_item.id,
            'name': menu_item.name,
            'quantity': item_data.quantity,
            'unit_price': menu_item.price,
            'subtotal': item_subtotal,
            'notes': item_data.notes
        })
    
    delivery_fee = restaurant.delivery_fee
    total = subtotal + delivery_fee
    
    # Verificar pedido mínimo
    if subtotal < restaurant.min_order:
        raise HTTPException(
            status_code=400,
            detail=f"Pedido mínimo de R$ {restaurant.min_order:.2f}"
        )
    
    # 4. Criar pedido
    new_order = Order(
        restaurant_id=order_data.restaurant_id,
        customer_id=current_user.id,
        status=OrderStatus.pending.value,
        subtotal=subtotal,
        delivery_fee=delivery_fee,
        total=total,
        delivery_address=order_data.delivery_address,
        delivery_notes=order_data.delivery_notes,
        payment_method=order_data.payment_method,
        estimated_time=restaurant.delivery_time
    )
    
    db.add(new_order)
    await db.flush()  # Gerar o ID
    
    # 5. Criar itens do pedido
    for item_data in order_items:
        order_item = OrderItem(
            order_id=new_order.id,
            menu_item_id=item_data['menu_item_id'],
            quantity=item_data['quantity'],
            unit_price=item_data['unit_price'],
            subtotal=item_data['subtotal'],
            notes=item_data['notes']
        )
        db.add(order_item)
    
    await db.commit()
    await db.refresh(new_order)
    
    # 6. Buscar pedido completo com itens
    return await get_order_detail(new_order.id, current_user, db)


# ------------ GET ORDER DETAIL ------------
@router.get("/{order_id}", response_model=OrderResponse)
async def get_order_detail(
    order_id: str,
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    """Detalhes de um pedido específico"""
    
    stmt = select(Order).options(
        selectinload(Order.restaurant),
        selectinload(Order.items).selectinload(OrderItem.menu_item)
    ).where(Order.id == order_id)
    
    result = await db.execute(stmt)
    order = result.scalar_one_or_none()
    
    if not order:
        raise HTTPException(status_code=404, detail="Pedido não encontrado")
    
    # Verificar se o pedido pertence ao usuário (ou é admin)
    if order.customer_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Sem permissão para ver este pedido")
    
    # Construir response
    order_items = []
    for item in order.items:
        order_items.append(OrderItemResponse(
            id=item.id,
            menu_item_id=item.menu_item_id,
            name=item.menu_item.name if item.menu_item else "Item não disponível",
            quantity=item.quantity,
            unit_price=item.unit_price,
            subtotal=item.subtotal,
            notes=item.notes
        ))
    
    return OrderResponse(
        id=order.id,
        restaurant_id=order.restaurant_id,
        restaurant_name=order.restaurant.name,
        status=order.status.value if hasattr(order.status, 'value') else order.status,
        subtotal=order.subtotal,
        delivery_fee=order.delivery_fee,
        total=order.total,
        delivery_address=order.delivery_address,
        payment_method=order.payment_method.value if hasattr(order.payment_method, 'value') else order.payment_method,
        estimated_time=order.estimated_time,
        items=order_items,
        created_at=order.created_at,
        confirmed_at=order.confirmed_at,
        delivered_at=order.delivered_at
    )


# ------------ GET USER ORDERS ------------
@router.get("/", response_model=List[OrderListResponse])
async def list_user_orders(
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    """Lista todos os pedidos do usuário"""
    
    stmt = select(Order).options(
        selectinload(Order.restaurant)
    ).where(
        Order.customer_id == current_user.id
    ).order_by(Order.created_at.desc())
    
    result = await db.execute(stmt)
    orders = result.scalars().all()
    
    return [
        OrderListResponse(
            id=order.id,
            restaurant_name=order.restaurant.name,
            restaurant_image=order.restaurant.image,
            status=order.status.value if hasattr(order.status, 'value') else order.status,
            total=order.total,
            created_at=order.created_at
        )
        for order in orders
    ]


# ------------ UPDATE ORDER STATUS (Admin/Restaurant) ------------
@router.put("/{order_id}/status", response_model=OrderResponse)
async def update_order_status(
    order_id: str,
    new_status: str,
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    """Atualizar status do pedido (apenas admin ou dono do restaurante)"""
    
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Sem permissão")
    
    stmt = select(Order).where(Order.id == order_id)
    result = await db.execute(stmt)
    order = result.scalar_one_or_none()
    
    if not order:
        raise HTTPException(status_code=404, detail="Pedido não encontrado")
    
    # Atualizar status
    try:
        order.status = OrderStatus[new_status].value
    except KeyError:
        raise HTTPException(status_code=400, detail="Status inválido")
    
    # Atualizar timestamps
    if new_status == "confirmed" and not order.confirmed_at:
        order.confirmed_at = datetime.utcnow()
    elif new_status == "delivered" and not order.delivered_at:
        order.delivered_at = datetime.utcnow()
    
    await db.commit()
    
    return await get_order_detail(order_id, current_user, db)

