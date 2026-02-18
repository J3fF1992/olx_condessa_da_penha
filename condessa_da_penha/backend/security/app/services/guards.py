# app/services/guards.py
from fastapi import Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.database.setup import get_db
from app.database.homepage.models_home import Item, User
from app.services.crud import get_current_user_from_token

async def owner_or_admin_item(
    item_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user_from_token),
) -> Item:
    res = await db.execute(select(Item).where(Item.id == item_id))
    obj = res.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="Item não encontrado")
    if obj.owner_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Sem permissão")
    return obj
