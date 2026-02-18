# backend/app/routers/homepage/route_home.py

from fastapi import APIRouter
from typing import List, Optional
from pydantic import BaseModel
from app.database.schemas import Token # Importe o esquema de Token

# Esquema de resposta para um item, alinhado com o seu modelo do frontend
# Para simplificar, estamos definindo aqui, mas idealmente estaria em um módulo de 'schemas'
class ItemResponse(BaseModel):
    id: int
    name: str
    price: str
    
    image: str
    quote: Optional[str] = None
    seller: Optional[dict] = None

# A 'router' é a nossa coleção de endpoints
router = APIRouter()





# Dados fictícios para a página inicial
MOCKED_FEATURED_ITEMS = [
    { "id": 1, "name": "Guarda-Roupa de Casal", "price": "R$ 600", "location": "Bloco 2, Apt 34", "image": "/image/olx-items/guarda-roupa.jpg", "quote": "As vendas aumentaram bastante e as visualizações dos anúncios também. As pessoas se sentiram mais seguras pra comprar.", "seller": { "name": "Igor Nova" } },
    { "id": 2, "name": "Armário de Cozinha", "price": "R$ 1.300", "location": "Bloco 5, Apt 21", "image": "/image/olx-items/cozinha.jpg", "quote": "Meu negócio decolou depois que comecei a anunciar aqui!", "seller": { "name": "Fernanda" } },
    { "id": 3, "name": "Tênis Esportivo", "price": "R$ 150", "location": "Bloco 7, Apt 18", "image": "/image/olx-items/tenis.jpg", "quote": "É muito fácil de usar e encontro tudo que preciso!", "seller": { "name": "Carlos" } },
    { "id": 4, "name": "Geladeira Usada", "price": "R$ 850", "location": "Bloco 3, Apt 09", "image": "/image/olx-items/geladeira.jpg", "quote": "Achei um ótimo negócio e consegui vender rápido.", "seller": { "name": "Mariana" } },
]

MOCKED_RECENT_ITEMS = [
    { "id": 5, "name": "Escrivaninha de Escritório", "price": "R$ 250", "location": "Bloco 1, Apt 10", "image": "/image/olx-items/escrivaninha.jpg" },
    { "id": 6, "name": "Cadeira de Balanço", "price": "R$ 180", "location": "Bloco 4, Apt 45", "image": "/image/olx-items/cadeira.jpg" },
    { "id": 7, "name": "Bicicleta Infantil", "price": "R$ 90", "location": "Bloco 6, Apt 32", "image": "/image/olx-items/bicicleta.jpg" },
    { "id": 8, "name": "Micro-ondas", "price": "R$ 300", "location": "Bloco 2, Apt 08", "image": "/image/olx-items/micro-ondas.jpg" },
    { "id": 9, "name": "Kit de Ferramentas", "price": "R$ 50", "location": "Bloco 5, Apt 27", "image": "/image/olx-items/ferramentas.jpg" },
]

# Endpoint para a seção de destaques (carrossel)
@router.get("/homepage/featured", response_model=List[ItemResponse])
def get_featured_items():
    return MOCKED_FEATURED_ITEMS

# Endpoint para a seção de anúncios recentes
@router.get("/homepage/recent", response_model=List[ItemResponse])
def get_recent_items():
    return MOCKED_RECENT_ITEMS