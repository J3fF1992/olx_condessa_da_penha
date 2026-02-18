from typing import Annotated, Optional, List
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete, or_, and_
from pathlib import Path
import os, uuid, shutil, datetime, contextlib

from app.database.setup import get_db
from app.database.homepage.models_home import User, Item, ItemImage, ItemFavorite
from app.database.schemas.homepage.olxique.schemas import (
    ItemCreate, ItemResponse, ItemUpdate, Categoria, FavoriteResponse
)
from app.services.crud import (
    get_current_user_from_token, update_item,
)
from app.services.guards import owner_or_admin_item

router = APIRouter(prefix="/items", tags=["items"])

MAX_IMAGE_MB = 5
MAX_IMAGES = 8
ALLOWED_CT = {"image/jpeg", "image/png"}

def build_upload_path(owner_id, category_slug, original_filename) -> str:
    today = datetime.date.today()
    base_dir = Path("uploads") / str(owner_id) / category_slug / f"{today.year}" / f"{today.month:02d}"
    base_dir.mkdir(parents=True, exist_ok=True)
    ext = "jpg"
    if original_filename and "." in original_filename:
        ext = original_filename.rsplit(".", 1)[-1].lower()
    return str(base_dir / f"{uuid.uuid4()}.{ext}")

# --------- CREATE (com múltiplas imagens) ---------
@router.post("/", response_model=ItemResponse, status_code=status.HTTP_201_CREATED)
async def create_item_route(
    payload: Annotated[ItemCreate, Depends(ItemCreate.as_form)],
    images: List[UploadFile] = File(...),
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    """
    Cria um novo item (anúncio) no OLXique.
    
    Requer autenticação via Bearer Token.
    """
    import logging
    logger = logging.getLogger(__name__)
    
    logger.info(f"item.create: title={payload.title} category={payload.category} user={current_user.email}")
    
    if not images or len(images) == 0:
        raise HTTPException(status_code=400, detail="Pelo menos uma imagem é obrigatória.")
    
    if len(images) > MAX_IMAGES:
        raise HTTPException(status_code=400, detail=f"Máximo de {MAX_IMAGES} imagens permitidas.")

    # Validar todas as imagens
    for img in images:
        if img.content_type not in ALLOWED_CT:
            raise HTTPException(status_code=400, detail="Formato de imagem não suportado (JPG/PNG).")
        
        pos = img.file.tell()
        img.file.seek(0, os.SEEK_END); size = img.file.tell(); img.file.seek(pos)
        if size > MAX_IMAGE_MB * 1024 * 1024:
            raise HTTPException(status_code=400, detail=f"Imagem acima de {MAX_IMAGE_MB}MB.")

    # Upload da primeira imagem (principal)
    main_image_path = build_upload_path(current_user.id, payload.category.value, images[0].filename)
    uploaded_paths = []

    try:
        # Salvar primeira imagem
        with open(main_image_path, "wb") as f:
            shutil.copyfileobj(images[0].file, f)
        uploaded_paths.append(main_image_path)

        # Criar item
        new_item = Item(
            title=payload.title,
            description=payload.description,
            price=payload.price,
            category=payload.category.value,
            condition=payload.condition.value,
            contact_whatsapp=payload.contact_whatsapp,
            contact_internal=payload.contact_internal,
            image_path=main_image_path,
            owner_id=current_user.id,
        )
        db.add(new_item)
        await db.flush()

        # Salvar imagens adicionais
        for idx, img in enumerate(images[1:], start=1):
            img_path = build_upload_path(current_user.id, payload.category.value, img.filename)
            with open(img_path, "wb") as f:
                shutil.copyfileobj(img.file, f)
            uploaded_paths.append(img_path)
            
            item_image = ItemImage(
                item_id=new_item.id,
                image_path=img_path,
                order=idx
            )
            db.add(item_image)

        await db.commit()
        await db.refresh(new_item)

    except Exception as e:
        # Limpar imagens em caso de erro
        for path in uploaded_paths:
            with contextlib.suppress(Exception):
                if os.path.exists(path):
                    os.remove(path)
        await db.rollback()
        raise HTTPException(status_code=500, detail=f"Erro ao criar item: {str(e)}") from e
    finally:
        for img in images:
            img.file.close()

    # Carregar dados completos
    result = await db.execute(
        select(Item).where(Item.id == new_item.id)
    )
    obj = result.scalar_one()
    
    response = ItemResponse.model_validate(obj)
    response.is_owner = True
    return response

# --------- LIST (com filtros avançados e ordenação) ---------
@router.get("/", response_model=list[ItemResponse])
async def list_items(
    category: Optional[Categoria] = None,
    condition: Optional[str] = None,
    min_price: Optional[float] = Query(None, ge=0),
    max_price: Optional[float] = Query(None, ge=0),
    search: Optional[str] = None,
    sort: str = Query("recentes", regex="^(recentes|preco_asc|preco_desc)$"),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=50),
    db: AsyncSession = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user_from_token),
):
    # Base query - apenas itens ativos
    stmt = select(Item).where(Item.is_active == True)
    
    # Filtros
    if category is not None:
        stmt = stmt.where(Item.category == category.value)
    
    if condition and condition != "any":
        stmt = stmt.where(Item.condition == condition)
    
    if min_price is not None:
        stmt = stmt.where(Item.price >= min_price)
    
    if max_price is not None:
        stmt = stmt.where(Item.price <= max_price)
    
    if search:
        search_term = f"%{search}%"
        stmt = stmt.where(
            or_(
                Item.title.ilike(search_term),
                Item.description.ilike(search_term)
            )
        )
    
    # Ordenação
    if sort == "preco_asc":
        stmt = stmt.order_by(Item.price.asc())
    elif sort == "preco_desc":
        stmt = stmt.order_by(Item.price.desc())
    else:  # recentes (default)
        stmt = stmt.order_by(Item.created_at.desc())
    
    # Paginação
    stmt = stmt.offset((page - 1) * page_size).limit(page_size)
    
    res = await db.execute(stmt)
    items = res.scalars().all()
    
    # Buscar favoritos do usuário (se autenticado)
    favorite_item_ids = set()
    if current_user:
        fav_stmt = select(ItemFavorite.item_id).where(
            ItemFavorite.user_id == current_user.id
        )
        fav_res = await db.execute(fav_stmt)
        favorite_item_ids = {fav_id for (fav_id,) in fav_res.all()}
    
    # Construir responses
    responses = []
    for item in items:
        response = ItemResponse.model_validate(item)
        response.is_favorited = item.id in favorite_item_ids
        response.is_owner = current_user and item.owner_id == current_user.id
        responses.append(response)
    
    return responses

# --------- GET by id (com incremento de views) ---------
@router.get("/{item_id}", response_model=ItemResponse)
async def get_item_route(
    item_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user_from_token),
):
    res = await db.execute(select(Item).where(Item.id == item_id))
    obj = res.scalar_one_or_none()
    if not obj:
        raise HTTPException(status_code=404, detail="Item não encontrado")
    
    # Incrementar views_count (se não for o dono)
    if not current_user or obj.owner_id != current_user.id:
        obj.views_count += 1
        await db.commit()
        await db.refresh(obj)
    
    # Verificar se está favoritado
    is_favorited = False
    if current_user:
        fav_stmt = select(ItemFavorite).where(
            and_(
                ItemFavorite.item_id == item_id,
                ItemFavorite.user_id == current_user.id
            )
        )
        fav_res = await db.execute(fav_stmt)
        is_favorited = fav_res.scalar_one_or_none() is not None
    
    response = ItemResponse.model_validate(obj)
    response.is_favorited = is_favorited
    response.is_owner = current_user and obj.owner_id == current_user.id
    
    return response

# --------- PATCH (usa guard reutilizável) ---------
@router.patch("/{item_id}", response_model=ItemResponse)
async def update_item_route(
    item_id: int,
    payload: Annotated[ItemUpdate, Depends(ItemUpdate.as_form)],
    image: UploadFile | None = File(None),
    obj: Item = Depends(owner_or_admin_item),   # << garante dono/admin
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user_from_token),
):
    new_image_path: Optional[str] = None
    old_image_path: Optional[str] = None

    if image is not None:
        if image.content_type not in ALLOWED_CT:
            raise HTTPException(status_code=400, detail="Formato de imagem não suportado (JPG/PNG).")
        pos = image.file.tell()
        image.file.seek(0, os.SEEK_END); size = image.file.tell(); image.file.seek(pos)
        if size > MAX_IMAGE_MB * 1024 * 1024:
            raise HTTPException(status_code=400, detail=f"Imagem acima de {MAX_IMAGE_MB}MB.")

        category_for_path = (payload.category.value if payload.category else obj.category)
        new_image_path = build_upload_path(current_user.id, category_for_path, image.filename)
        try:
            with open(new_image_path, "wb") as f:
                shutil.copyfileobj(image.file, f)
        finally:
            image.file.close()
        old_image_path = obj.image_path

    try:
        obj = await update_item(db, obj, payload, new_image_path)
    except Exception:
        with contextlib.suppress(Exception):
            if new_image_path and os.path.exists(new_image_path):
                os.remove(new_image_path)
        raise

    if old_image_path and old_image_path != new_image_path:
        with contextlib.suppress(Exception):
            if os.path.exists(old_image_path):
                os.remove(old_image_path)

    return ItemResponse.model_validate(obj)

# --------- PAUSE/ACTIVATE item ---------
@router.put("/{item_id}/pause", response_model=ItemResponse)
async def pause_item_route(
    item_id: int,
    is_active: bool,
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Item).where(Item.id == item_id)
    res = await db.execute(stmt)
    obj = res.scalar_one_or_none()
    
    if not obj:
        raise HTTPException(status_code=404, detail="Item não encontrado")
    
    if obj.owner_id != current_user.id and not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Sem permissão para pausar este item")
    
    obj.is_active = is_active
    await db.commit()
    await db.refresh(obj)
    
    response = ItemResponse.model_validate(obj)
    response.is_owner = True
    return response

# --------- FAVORITE/UNFAVORITE item ---------
@router.post("/{item_id}/favorite", response_model=FavoriteResponse)
async def favorite_item_route(
    item_id: int,
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    # Verificar se item existe
    item_stmt = select(Item).where(Item.id == item_id)
    item_res = await db.execute(item_stmt)
    item = item_res.scalar_one_or_none()
    
    if not item:
        raise HTTPException(status_code=404, detail="Item não encontrado")
    
    # Verificar se já está favoritado
    fav_stmt = select(ItemFavorite).where(
        and_(
            ItemFavorite.item_id == item_id,
            ItemFavorite.user_id == current_user.id
        )
    )
    fav_res = await db.execute(fav_stmt)
    existing_fav = fav_res.scalar_one_or_none()
    
    if existing_fav:
        # Remover favorito
        await db.delete(existing_fav)
        await db.commit()
        return FavoriteResponse(is_favorited=False)
    else:
        # Adicionar favorito
        new_fav = ItemFavorite(
            item_id=item_id,
            user_id=current_user.id
        )
        db.add(new_fav)
        await db.commit()
        return FavoriteResponse(is_favorited=True)

# --------- MY ITEMS (meus anúncios) ---------
@router.get("/my/items", response_model=list[ItemResponse])
async def my_items_route(
    status_filter: Optional[str] = Query(None, regex="^(active|paused|all)$"),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=50),
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Item).where(Item.owner_id == current_user.id)
    
    if status_filter == "active":
        stmt = stmt.where(Item.is_active == True)
    elif status_filter == "paused":
        stmt = stmt.where(Item.is_active == False)
    # "all" ou None: retorna todos
    
    stmt = stmt.order_by(Item.created_at.desc())
    stmt = stmt.offset((page - 1) * page_size).limit(page_size)
    
    res = await db.execute(stmt)
    items = res.scalars().all()
    
    responses = []
    for item in items:
        response = ItemResponse.model_validate(item)
        response.is_owner = True
        response.is_favorited = False  # não precisa verificar para próprios items
        responses.append(response)
    
    return responses

# --------- FAVORITES (meus favoritos) ---------
@router.get("/my/favorites", response_model=list[ItemResponse])
async def my_favorites_route(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=50),
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    # Buscar IDs dos items favoritados
    fav_stmt = select(ItemFavorite.item_id).where(
        ItemFavorite.user_id == current_user.id
    ).order_by(ItemFavorite.created_at.desc())
    
    fav_stmt = fav_stmt.offset((page - 1) * page_size).limit(page_size)
    fav_res = await db.execute(fav_stmt)
    item_ids = [item_id for (item_id,) in fav_res.all()]
    
    if not item_ids:
        return []
    
    # Buscar items
    items_stmt = select(Item).where(Item.id.in_(item_ids))
    items_res = await db.execute(items_stmt)
    items = items_res.scalars().all()
    
    # Ordenar items pela ordem dos favoritos
    items_dict = {item.id: item for item in items}
    ordered_items = [items_dict[item_id] for item_id in item_ids if item_id in items_dict]
    
    responses = []
    for item in ordered_items:
        response = ItemResponse.model_validate(item)
        response.is_favorited = True
        response.is_owner = item.owner_id == current_user.id
        responses.append(response)
    
    return responses

# --------- DELETE (1 query segura) ---------
@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_item_route(
    item_id: int,
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    # (opcional) se você habilitar RLS (abaixo), injete o user_id na transação:
    # await db.execute(text("SET LOCAL app.current_user_id = :u"), {"u": str(current_user.id)})

    # Dono: deleta apenas se for o proprietário; Admin: pode deletar qualquer um
    if current_user.is_admin:
        stmt = delete(Item).where(Item.id == item_id).returning(Item.image_path)
    else:
        stmt = delete(Item).where(Item.id == item_id, Item.owner_id == current_user.id).returning(Item.image_path)

    result = await db.execute(stmt)
    row = result.first()
    if not row:
        # item não existe OU não pertence ao usuário
        raise HTTPException(status_code=404, detail="Item não encontrado")

    await db.commit()

    file_path = row[0]
    with contextlib.suppress(Exception):
        if file_path and os.path.exists(file_path):
            os.remove(file_path)
