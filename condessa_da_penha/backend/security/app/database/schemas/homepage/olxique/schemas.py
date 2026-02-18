# app/database/schemas/homepage/olxique/schemas.py
from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from fastapi import Form
from enum import Enum
from datetime import datetime
from uuid import UUID

class Categoria(str, Enum):
    imoveis = "imoveis"
    autos = "autos"
    autopecas = "autopecas"
    celulares_telefonia = "celulares-telefonia"
    casa_decoracao_utensilios = "casa-decoracao-utensilios"
    esportes_fitness = "esportes-fitness"
    servicos = "servicos"
    moda_beleza = "moda-beleza"
    artigos_infantis = "artigos-infantis"
    animais_estimacao = "animais-estimacao"
    musica_hobbies = "musica-hobbies"
    agro_industria = "agro-industria"
    vagas_emprego = "vagas-emprego"
    comercio = "comercio"
    cameras_drones = "cameras-drones"
    games = "games"
    tvs_video = "tvs-video"
    audio = "audio"
    informatica = "informatica"
    eletro = "eletro"
    moveis = "moveis"
    materiais_construcao = "materiais-construcao"
    escritorio_home_office = "escritorio-home-office"
    outros = "outros"

class CondicaoItem(str, Enum):
    novo = "novo"
    seminovo = "seminovo"
    usado = "usado"
    recondicionado = "recondicionado"
    avariado = "avariado"

class ItemCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=50)
    description: str = Field(..., min_length=10, max_length=500)
    price: float = Field(..., gt=0)
    category: Categoria
    condition: CondicaoItem  # agora é Enum
    contact_whatsapp: Optional[str] = None
    contact_internal: bool = True

    @classmethod
    def as_form(
        cls,
        title: str = Form(...),
        description: str = Form(...),
        price: float = Form(...),        
        category: Categoria = Form(...),
        condition: CondicaoItem = Form(...),
        contact_whatsapp: Optional[str] = Form(None),
        contact_internal: bool = Form(True),
    ):
        return cls(
            title=title,
            description=description,
            price=price,
            category=category,
            condition=condition,
            contact_whatsapp=contact_whatsapp,
            contact_internal=contact_internal,
        )

class ItemImageResponse(BaseModel):
    id: int
    image_path: str
    order: int
    
    model_config = ConfigDict(from_attributes=True)

class OwnerResponse(BaseModel):
    id: UUID
    nome_completo: str
    bloco: Optional[str]
    apartamento: Optional[str]
    
    model_config = ConfigDict(from_attributes=True)

class ItemResponse(BaseModel):
    id: int
    title: str
    description: str
    price: float    
    category: Categoria
    condition: CondicaoItem
    image_path: str
    images: List[ItemImageResponse] = []
    views_count: int = 0
    is_active: bool = True
    contact_whatsapp: Optional[str] = None
    contact_internal: bool = True
    owner_id: UUID
    owner: Optional[OwnerResponse] = None
    created_at: datetime
    is_favorited: bool = False
    is_owner: bool = False

    model_config = ConfigDict(from_attributes=True)

class ItemUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=3, max_length=50)
    description: Optional[str] = Field(None, min_length=10, max_length=500)
    price: Optional[float] = Field(None, gt=0)    
    category: Optional[Categoria] = None
    condition: Optional[CondicaoItem] = None
    contact_whatsapp: Optional[str] = None
    contact_internal: Optional[bool] = None
    is_active: Optional[bool] = None

    @classmethod
    def as_form(
        cls,
        title: Optional[str] = Form(None),
        description: Optional[str] = Form(None),
        price: Optional[float] = Form(None),        
        category: Optional[Categoria] = Form(None),
        condition: Optional[CondicaoItem] = Form(None),
        contact_whatsapp: Optional[str] = Form(None),
        contact_internal: Optional[bool] = Form(None),
        is_active: Optional[bool] = Form(None),
    ):
        return cls(
            title=title,
            description=description,
            price=price,            
            category=category,
            condition=condition,
            contact_whatsapp=contact_whatsapp,
            contact_internal=contact_internal,
            is_active=is_active,
        )

class FavoriteResponse(BaseModel):
    is_favorited: bool
    
class ItemListQueryParams(BaseModel):
    category: Optional[Categoria] = None
    condition: Optional[str] = None
    min_price: Optional[float] = None
    max_price: Optional[float] = None
    search: Optional[str] = None
    sort: Optional[str] = "recentes"  # recentes, preco_asc, preco_desc
    page: int = 1
    page_size: int = 20
