# app/database/schemas/homepage/olxique/schemas.py
from pydantic import BaseModel, Field, ConfigDict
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
    condition: CondicaoItem

    @classmethod
    def as_form(
        cls,
        title: str = Form(...),
        description: str = Form(...),
        price: float = Form(...),
        category: Categoria = Form(...),
        condition: CondicaoItem = Form(...),
    ):
        return cls(
            title=title,
            description=description,
            price=price,
            category=category,
            condition=condition,
        )

class ItemResponse(BaseModel):
    id: int
    title: str
    description: str
    price: float
    category: Categoria
    condition: CondicaoItem
    image_path: str
    owner_id: UUID
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
