# 🔧 PLANO DE ATIVIDADES - DESENVOLVEDOR BACKEND

**Atribuído a**: Dev Backend  
**Data de Início**: 18 de fevereiro de 2026  
**Duração Total**: 31 dias úteis  
**Versão**: 1.0

---

## 📋 RESUMO DAS RESPONSABILIDADES

Você é responsável pela implementação de todos os endpoints e lógica de servidor que suportem as features do frontend. Prioridade: **Testes de qualidade, Segurança, Performance**.

### KPIs (Key Performance Indicators)
- Cobertura de testes: 70%+
- Zero bugs críticos em produção
- Tempo de resposta API: < 500ms (p95)
- Uptime: 99.9%+

---

## 🚀 ATIVIDADES POR FASE

---

## FASE 1: ÁREA DO USUÁRIO LOGADO (5 dias úteis)

### B1.1 — Endpoint `GET /api/users/me/stats`
**Duração**: 1 dia  
**Prioridade**: 🔴 Crítica  
**Esforço**: 4h  

**Objetivo**
Retornar agregação de estatísticas do usuário logado.

**Especificação Técnica**

**Request**
```
GET /api/users/me/stats
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "total_ads": 15,
  "active_ads": 12,
  "paused_ads": 3,
  "total_views": 342,
  "total_favorites": 28,
  "recent_activity": {
    "last_ad_created": "2024-02-18T10:30:00Z",
    "last_view_received": "2024-02-18T14:22:00Z",
    "last_favorite_added": "2024-02-17T09:15:00Z"
  }
}
```

**Implementação**

1. **Query otimizada com JOINs**
   ```python
   # app/services/user_service.py
   async def get_user_stats(user_id: UUID) -> UserStatsResponse:
       stmt = (
           select(
               func.count(Item.id).label("total_ads"),
               func.sum(case((Item.is_active == True, 1), else_=0)).label("active_ads"),
               func.sum(Item.views).label("total_views"),
               func.count(Favorite.id).label("total_favorites"),
               func.max(Item.created_at).label("last_ad_created"),
           )
           .join(Item, Item.owner_id == user_id)
           .outerjoin(Favorite, Favorite.item_id == Item.id)
           .where(Item.owner_id == user_id)
       )
       result = await db.execute(stmt)
       return UserStatsResponse(**dict(result))
   ```

2. **Endpoint**
   ```python
   # app/routes/users.py
   @router.get("/me/stats", response_model=UserStatsResponse)
   async def get_user_stats(current_user: User = Depends(get_current_user)):
       return await user_service.get_user_stats(current_user.id)
   ```

3. **Cache (Redis/memory)**
   - TTL: 5 minutos
   - Invalidar ao criar/pausar anúncio

4. **Tratamento de erros**
   - 401: Usuário não autenticado
   - 500: Erro na agregação

**Testes**
- [ ] Usuário sem anúncios retorna 0
- [ ] Usuário com 10 anúncios retorna count correto
- [ ] Cache funciona (segunda chamada é rápida)

**Critério de Aceitação**
- [ ] Retorna HTTP 200 com dados corretos
- [ ] Query executa em < 200ms
- [ ] Documentado no Swagger

---

### B1.2 — Endpoint `GET /api/users/me/activity`
**Duração**: 1 dia  
**Prioridade**: 🔴 Crítica  
**Esforço**: 4h  

**Objetivo**
Retornar histórico de atividades recentes do usuário.

**Especificação Técnica**

**Request**
```
GET /api/users/me/activity?limit=10&offset=0
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "items": [
    {
      "id": "uuid",
      "type": "item_created",
      "title": "iPhone 12 em perfeito estado",
      "description": "iPhone 12 nunca foi usado",
      "timestamp": "2024-02-18T10:30:00Z",
      "metadata": {
        "item_id": "uuid",
        "price": 1500.00,
        "category": "Eletrônicos"
      }
    },
    {
      "id": "uuid",
      "type": "item_favorited_by",
      "title": "iPhone 12 em perfeito estado",
      "favorited_by_user": "João Silva",
      "timestamp": "2024-02-17T14:22:00Z"
    },
    {
      "id": "uuid",
      "type": "item_viewed",
      "title": "iPhone 12 em perfeito estado",
      "viewed_count": 5,
      "timestamp": "2024-02-17T12:00:00Z"
    }
  ],
  "total": 50,
  "limit": 10,
  "offset": 0
}
```

**Implementação**

1. **Tabela de atividades (ou derivada)**
   - Logs de: item criado, favorito, visualização
   - Armazenar em cache (Redis) para performance

2. **Endpoint com paginação**
   ```python
   @router.get("/me/activity", response_model=ActivityListResponse)
   async def get_user_activity(
       current_user: User = Depends(get_current_user),
       limit: int = Query(10, ge=1, le=50),
       offset: int = Query(0, ge=0)
   ):
       return await user_service.get_user_activity(
           current_user.id, 
           limit=limit, 
           offset=offset
       )
   ```

3. **Cursor-based pagination** (opcional para v1)
   - Mais eficiente em grandes volumes

**Testes**
- [ ] Usuário novo retorna lista vazia
- [ ] Retorna últimas 10 atividades em ordem decrescente
- [ ] Paginação funciona (offset correto)

**Critério de Aceitação**
- [ ] Retorna HTTP 200 com estrutura correta
- [ ] Paginação funciona
- [ ] Documentado no Swagger

---

### B1.3 — Melhorar endpoint `GET /api/users/me`
**Duração**: 1 dia  
**Prioridade**: 🔴 Crítica  
**Esforço**: 3h  

**Objetivo**
Retornar perfil completo do usuário com informações de autenticação.

**Especificação Técnica**

**Response (200)**
```json
{
  "id": "uuid",
  "email": "usuario@email.com",
  "nome_completo": "João Silva",
  "bloco": "3",
  "apartamento": "402",
  "telefone": "+5511999999999",
  "auth_provider": "google",
  "foto_url": "https://example.com/foto.jpg",
  "bio": "Comprador ativo, busco boas oportunidades",
  "is_active": true,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-02-18T00:00:00Z"
}
```

**Mudanças Necessárias**
- Adicionar `auth_provider` (email, google, etc)
- Adicionar `foto_url`
- Adicionar `bio` (biografia/descrição do usuário)

**Implementação**
```python
class UserProfile(BaseModel):
    id: UUID
    email: str
    nome_completo: str
    bloco: str
    apartamento: str
    telefone: str
    auth_provider: str  # "email" ou "google"
    foto_url: Optional[str] = None
    bio: Optional[str] = None
    is_active: bool
    created_at: datetime
    updated_at: datetime
```

**Testes**
- [ ] Retorna campos obrigatórios
- [ ] Retorna foto_url se existir
- [ ] Retorna bio se existir
- [ ] auth_provider correto

---

### B1.4 — Endpoint `POST /api/users/me/update-profile`
**Duração**: 1 dia  
**Prioridade**: 🔴 Crítica  
**Esforço**: 4h  

**Objetivo**
Permitir usuário editar perfil (nome, bio, foto).

**Especificação Técnica**

**Request**
```
POST /api/users/me/update-profile
Content-Type: multipart/form-data
Authorization: Bearer <token>

Form Fields:
  - nome_completo (string, max 100)
  - bio (string, max 500, opcional)
  - foto (file, max 5MB, opcional)
```

**Response (200)**
```json
{
  "message": "Perfil atualizado com sucesso",
  "user": { ... UserProfile ... }
}
```

**Implementação**

1. **Validações**
   - Nome: 2-100 caracteres
   - Bio: 0-500 caracteres
   - Foto: JPEG, PNG, max 5MB

2. **Upload de imagem**
   ```python
   # Salvar em: backend/security/uploads/profiles/{user_id}/
   # Gerar thumbnail 200x200
   # Retornar URL: https://api.example.com/uploads/profiles/{user_id}/foto.jpg
   ```

3. **Auditoria**
   - Log de mudanças em tabela `user_profile_history`

**Testes**
- [ ] Atualiza nome com sucesso
- [ ] Valida nome vazio (erro 422)
- [ ] Upload de foto funciona
- [ ] Bio atualiza com sucesso
- [ ] Rejeita arquivo > 5MB

---

### B1.5 — Endpoint `POST /api/users/me/change-password` (apenas email)
**Duração**: 1 dia  
**Prioridade**: 🔴 Crítica  
**Esforço**: 3h  

**Objetivo**
Permitir usuários com auth_provider="email" alterar senha.

**Especificação Técnica**

**Request**
```
POST /api/users/me/change-password
Content-Type: application/json
Authorization: Bearer <token>

{
  "current_password": "senha_atual",
  "new_password": "novaSenha123!",
  "confirm_password": "novaSenha123!"
}
```

**Response (200)**
```json
{
  "message": "Senha alterada com sucesso"
}
```

**Erros Possíveis**
```
400: Senhas não conferem
401: Senha atual incorreta
403: Usuário autenticado via Google (não pode alterar)
422: Nova senha não atende critérios (força)
```

**Validação de Força da Senha**
- Mínimo 8 caracteres
- Pelo menos 1 maiúscula
- Pelo menos 1 número
- Pelo menos 1 caractere especial (!@#$%^&*)

**Implementação**
```python
@router.post("/me/change-password")
async def change_password(
    current_user: User = Depends(get_current_user),
    data: ChangePasswordRequest
):
    # Validar que é usuário email
    if current_user.auth_provider != "email":
        raise HTTPException(status_code=403, detail="...")
    
    # Validar senha atual
    if not verify_password(data.current_password, current_user.hashed_password):
        raise HTTPException(status_code=401, detail="Senha atual incorreta")
    
    # Validar novo password
    validate_password_strength(data.new_password)
    
    # Hash nova senha
    current_user.hashed_password = hash_password(data.new_password)
    await db.commit()
```

**Testes**
- [ ] Altera senha com sucesso
- [ ] Rejeita senha fraca
- [ ] Rejeita usuário Google
- [ ] Rejeita senha atual incorreta

---

## FASE 2: OLXIQUE - ESTRUTURAL (6 dias úteis)

### B2.1 — Sistema de Busca Avançada
**Duração**: 1.5 dias  
**Prioridade**: 🟠 Alta  
**Esforço**: 8h  

**Objetivo**
Implementar full-text search com filtros múltiplos.

**Especificação Técnica**

**Request**
```
GET /olxique/search?q=iphone&category=eletrônicos&condition=novo&price_min=500&price_max=2000&page=1&limit=10
```

**Response (200)**
```json
{
  "items": [
    {
      "id": "uuid",
      "title": "iPhone 12 novo",
      "description": "...",
      "category": "Eletrônicos",
      "price": 1500,
      "condition": "novo",
      "images": ["url1", "url2"],
      "owner_name": "João",
      "created_at": "2024-02-18T10:00:00Z",
      "views": 15,
      "relevance_score": 0.95
    }
  ],
  "total": 142,
  "page": 1,
  "limit": 10,
  "pages": 15
}
```

**Implementação**

1. **Full-Text Search no PostgreSQL**
   ```sql
   -- Criar índice
   CREATE INDEX idx_items_fulltext ON items 
   USING GIN (to_tsvector('portuguese', title || ' ' || description));
   ```

2. **Query**
   ```python
   async def search_items(
       q: str,
       category_id: Optional[UUID] = None,
       condition: Optional[str] = None,
       price_min: Optional[float] = None,
       price_max: Optional[float] = None,
       page: int = 1,
       limit: int = 10
   ):
       query = select(Item).where(
           to_tsvector('portuguese', Item.title + Item.description)
           .match(plainto_tsquery('portuguese', q))
       )
       
       if category_id:
           query = query.where(Item.category_id == category_id)
       if condition:
           query = query.where(Item.condition == condition)
       if price_min:
           query = query.where(Item.price >= price_min)
       if price_max:
           query = query.where(Item.price <= price_max)
       
       # ... paginação e ordenação por relevância
   ```

3. **Ranking de Relevância**
   - Pontuação alta: título corresponde
   - Menos alta: descrição corresponde
   - Bônus: anúncio recente
   - Bônus: muitas visualizações

**Testes**
- [ ] Busca com termo único funciona
- [ ] Filtros múltiplos funcionam juntos
- [ ] Paginação funciona
- [ ] Relevância ordena corretamente

---

### B2.2 — Sistema de Categorias Dinâmicas
**Duração**: 1 dia  
**Prioridade**: 🟠 Alta  
**Esforço**: 5h  

**Objetivo**
Categorias com contagem dinâmica de anúncios.

**Especificação Técnica**

**Request**
```
GET /olxique/categories
```

**Response (200)**
```json
{
  "categories": [
    {
      "id": "uuid",
      "name": "Eletrônicos",
      "slug": "eletronicos",
      "icon": "📱",
      "description": "Celulares, notebooks, câmeras...",
      "count": 142
    },
    {
      "id": "uuid",
      "name": "Móveis",
      "slug": "moveis",
      "icon": "🪑",
      "description": "Cadeiras, mesas, sofás...",
      "count": 87
    }
    // ... mais 13 categorias
  ]
}
```

**Implementação**

1. **Tabela Categories**
   ```python
   class Category(Base):
       __tablename__ = "olxique_categories"
       
       id = Column(UUID, primary_key=True)
       name = Column(String(100), unique=True)
       slug = Column(String(100), unique=True)
       icon = Column(String(10))  # emoji
       description = Column(String(500))
       created_at = Column(DateTime, default=datetime.utcnow)
   ```

2. **Seed 15 categorias padrão**
   ```python
   DEFAULT_CATEGORIES = [
       {"name": "Eletrônicos", "slug": "eletronicos", "icon": "📱"},
       {"name": "Móveis", "slug": "moveis", "icon": "🪑"},
       {"name": "Roupas e Acessórios", "slug": "roupas", "icon": "👕"},
       {"name": "Casa e Decoração", "slug": "casa", "icon": "🏠"},
       {"name": "Desenvolvimento Pessoal", "slug": "livros", "icon": "📚"},
       {"name": "Esportes", "slug": "esportes", "icon": "⚽"},
       {"name": "Instrumentos Musicais", "slug": "musica", "icon": "🎸"},
       {"name": "Carro Equipamento", "slug": "auto", "icon": "🚗"},
       {"name": "Pets", "slug": "pets", "icon": "🐕"},
       {"name": "Serviços", "slug": "servicos", "icon": "💼"},
       # ... 5 mais
   ]
   ```

3. **Cache de Categorias**
   - TTL: 1 hora
   - Invalidar ao criar/deletar item

4. **Contar anúncios ativos por categoria**
   ```python
   categories = await db.execute(
       select(
           Category,
           func.count(Item.id).over(
               partition_by=Category.id
           ).label("count")
       )
       .join(Item)
       .where(Item.is_active == True)
   )
   ```

**Testes**
- [ ] Retorna 15 categorias
- [ ] Count é atualizado quando item é criado
- [ ] Cache funciona

---

### B2.3 — Sistema de Denúncias (Reports)
**Duração**: 1 dia  
**Prioridade**: 🟠 Alta  
**Esforço**: 5h  

**Objetivo**
Permitir usuários denunciarem anúncios inapropriados.

**Especificação Técnica**

**Request**
```
POST /olxique/items/{item_id}/report
Authorization: Bearer <token>
Content-Type: application/json

{
  "reason": "spam",
  "description": "Este item não existe, é claramente fake"
}
```

**Motivos Válidos**
- spam
- inapropriado
- preço_incorreto
- contato_externo
- outro

**Response (201)**
```json
{
  "message": "Denúncia enviada com sucesso",
  "report_id": "uuid"
}
```

**Implementação**

1. **Tabela Reports**
   ```python
   class ItemReport(Base):
       __tablename__ = "olxique_reports"
       
       id = Column(UUID, primary_key=True)
       item_id = Column(UUID, ForeignKey("olxique_items.id"))
       user_id = Column(UUID, ForeignKey("users.id"))
       reason = Column(Enum(ReportReason))
       description = Column(String(500))
       status = Column(String(20), default="open")  # open, reviewing, resolved, dismissed
       admin_notes = Column(String(500), nullable=True)
       created_at = Column(DateTime, default=datetime.utcnow)
       resolved_at = Column(DateTime, nullable=True)
   ```

2. **Validações**
   - Usuário não pode denunciar seu próprio anúncio
   - Limite: 1 denúncia por usuário por item

3. **Rate Limiting**
   - Máximo 10 denúncias por usuário por hora

4. **Endpoint**
   ```python
   @router.post("/items/{item_id}/report", status_code=201)
   async def report_item(
       item_id: UUID,
       report_data: ItemReportRequest,
       current_user: User = Depends(get_current_user)
   ):
       item = await get_item_or_404(item_id)
       
       if item.owner_id == current_user.id:
           raise HTTPException(status_code=403, detail="Não pode denunciar seu próprio anúncio")
       
       # Verificar se já tem denúncia
       existing = await db.execute(
           select(ItemReport).where(
               (ItemReport.item_id == item_id) &
               (ItemReport.user_id == current_user.id)
           )
       )
       if existing.scalars().first():
           raise HTTPException(status_code=400, detail="Você já denunciou este item")
       
       report = ItemReport(
           item_id=item_id,
           user_id=current_user.id,
           reason=report_data.reason,
           description=report_data.description
       )
       db.add(report)
       await db.commit()
   ```

**Testes**
- [ ] Aceita denúncia válida
- [ ] Rejeita denúncia de próprio item
- [ ] Rejeita denúncia duplicada
- [ ] Rate limiting funciona

---

### B2.4 — Analytics para Vendedores
**Duração**: 1.5 dias  
**Prioridade**: 🟠 Alta  
**Esforço**: 8h  

**Objetivo**
Fornecer métricas de performance para vendedores.

**Especificação Técnica**

**Request**
```
GET /olxique/items/{item_id}/analytics
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "item_id": "uuid",
  "title": "iPhone 12",
  "total_views": 342,
  "total_favorites": 28,
  "total_contacts": 12,
  "ctr": 0.082,
  "days_active": 18,
  "views_per_day": [
    {
      "date": "2024-02-01",
      "views": 5,
      "favorites": 1,
      "contacts": 0
    },
    // ... até hoje
  ],
  "top_referrers": [
    {"source": "search", "views": 150},
    {"source": "category_browse", "views": 120},
    {"source": "home_featured", "views": 72}
  ]
}
```

**Implementação**

1. **Tabela de Analytics**
   ```python
   class ItemAnalytics(Base):
       __tablename__ = "olxique_item_analytics"
       
       id = Column(UUID, primary_key=True)
       item_id = Column(UUID, ForeignKey("olxique_items.id"))
       date = Column(Date)
       views = Column(Integer, default=0)
       favorites_added = Column(Integer, default=0)
       contacts_made = Column(Integer, default=0)
       source = Column(String(50))  # search, category, home, direct
       unique_constraint(item_id, date, source)
   ```

2. **Registrar eventos**
   - Ao visualizar item: analytics.views += 1
   - Ao favoritar: analytics.favorites_added += 1
   - Ao contatar: analytics.contacts_made += 1

3. **Cálculos**
   - CTR = total_favorites / total_views
   - Days Active = now - created_at
   - Views Per Day = agregação por data

4. **Validações**
   - Apenas vendedor pode ver analytics de seu item
   - Dados de últimos 90 dias apenas

**Testes**
- [ ] Retorna 0 para novo item
- [ ] Contador de views incrementa
- [ ] CTR calculado corretamente
- [ ] Apenas owner vê dados

---

### B2.5 — Sistema de Notificações (Base)
**Duração**: 1 dia  
**Prioridade**: 🟠 Alta  
**Esforço**: 5h  

**Objetivo**
Base para sistema de notificações (poll/WebSocket depois).

**Especificação Técnica**

**Request**
```
GET /olxique/notifications?read=false&limit=20
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "notifications": [
    {
      "id": "uuid",
      "type": "item_favorited",
      "title": "Seu iPhone 12 foi favoritado!",
      "description": "João Silva favoritou seu iPhone 12",
      "read": false,
      "link": "/olxique/items/item-uuid",
      "created_at": "2024-02-18T14:22:00Z"
    },
    {
      "id": "uuid",
      "type": "new_offer",
      "title": "Nova oferta para iPhone 12",
      "description": "João Silva ofereceu R$ 1200",
      "read": false,
      "link": "/olxique/items/item-uuid/offers",
      "created_at": "2024-02-18T13:45:00Z"
    }
  ],
  "total": 5,
  "unread_count": 3
}
```

**Tipos de Notificação**
- item_favorited: Alguém favoritou anúncio
- new_offer: Recebi oferta no anúncio
- new_contact: Alguém entrou em contato
- item_paused: Seu anúncio foi pausado (admin)
- new_review: Recebeu avaliação

**Implementação**

1. **Tabela Notifications**
   ```python
   class Notification(Base):
       __tablename__ = "olxique_notifications"
       
       id = Column(UUID, primary_key=True)
       user_id = Column(UUID, ForeignKey("users.id"))
       type = Column(Enum(NotificationType))
       title = Column(String(200))
       description = Column(String(500))
       link = Column(String(500))
       read = Column(Boolean, default=False)
       read_at = Column(DateTime, nullable=True)
       created_at = Column(DateTime, default=datetime.utcnow)
       deleted_at = Column(DateTime, nullable=True)  # soft delete
   ```

2. **Endpoints**
   ```python
   @router.get("/notifications")
   async def get_notifications(
       current_user: User = Depends(get_current_user),
       read: Optional[bool] = None,
       limit: int = Query(20, le=100)
   ):
       query = select(Notification).where(
           (Notification.user_id == current_user.id) &
           (Notification.deleted_at.is_(None))
       )
       
       if read is not None:
           query = query.where(Notification.read == read)
       
       query = query.order_by(Notification.created_at.desc()).limit(limit)
       
       notifications = await db.execute(query)
       unread_count = await count_unread(current_user.id)
       
       return NotificationListResponse(
           notifications=notifications.scalars().all(),
           unread_count=unread_count
       )
   
   @router.put("/notifications/{notification_id}/read")
   async def mark_as_read(
       notification_id: UUID,
       current_user: User = Depends(get_current_user)
   ):
       notification = await get_notification_or_404(notification_id)
       if notification.user_id != current_user.id:
           raise HTTPException(status_code=403)
       
       notification.read = True
       notification.read_at = datetime.utcnow()
       await db.commit()
   ```

3. **Geração de Notificações**
   - Criar evento ao favoritar
   - Criar evento ao entrar em contato
   - (Chat e Ofertas criarão suas notificações na Fase 3)

**Testes**
- [ ] GET retorna notificações do usuário
- [ ] PUT marca como lida
- [ ] Filtra por read status
- [ ] Limits paginação

---

## FASE 3: FEATURES AVANÇADAS (8 dias úteis)

### B3.1 — Sistema de Chat/Mensagens
**Duração**: 2 dias  
**Prioridade**: 🟡 Média  
**Esforço**: 10h  

**Objetivo**
Permitir comunicação entre comprador/vendedor.

**Especificação Técnica**

**Tabelas**
```python
class Conversation(Base):
    __tablename__ = "olxique_conversations"
    
    id = Column(UUID, primary_key=True)
    item_id = Column(UUID, ForeignKey("olxique_items.id"))
    buyer_id = Column(UUID, ForeignKey("users.id"))
    seller_id = Column(UUID, ForeignKey("users.id"))
    last_message = Column(String)
    last_message_at = Column(DateTime)
    unread_count_seller = Column(Integer, default=0)
    unread_count_buyer = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

class Message(Base):
    __tablename__ = "olxique_messages"
    
    id = Column(UUID, primary_key=True)
    conversation_id = Column(UUID, ForeignKey("olxique_conversations.id"))
    sender_id = Column(UUID, ForeignKey("users.id"))
    content = Column(String(1000))
    read = Column(Boolean, default=False)
    read_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
```

**Endpoints**

```python
# Iniciar conversa (ao clicar "Contatar" num item)
@router.post("/items/{item_id}/contact")
async def start_conversation(
    item_id: UUID,
    data: ContactRequest,  # { "message": "Oi, tudo bem?" }
    current_user: User = Depends(get_current_user)
):
    item = await get_item_or_404(item_id)
    
    # Não pode contatar a si mesmo
    if item.owner_id == current_user.id:
        raise HTTPException(status_code=403)
    
    # Buscar ou criar conversa
    conversation = await db.execute(
        select(Conversation).where(
            (Conversation.item_id == item_id) &
            (Conversation.buyer_id == current_user.id) &
            (Conversation.seller_id == item.owner_id)
        )
    )
    conversation = conversation.scalars().first()
    
    if not conversation:
        conversation = Conversation(
            item_id=item_id,
            buyer_id=current_user.id,
            seller_id=item.owner_id
        )
        db.add(conversation)
        await db.flush()
    
    # Adicionar mensagem
    message = Message(
        conversation_id=conversation.id,
        sender_id=current_user.id,
        content=data.message
    )
    db.add(message)
    
    # Atualizar last_message
    conversation.last_message = data.message
    conversation.last_message_at = datetime.utcnow()
    
    await db.commit()
    
    # Criar notificação para vendedor
    await create_notification(
        user_id=item.owner_id,
        type="new_contact",
        title="Nova mensagem",
        description=f"{current_user.nome_completo} entrou em contato"
    )

# Listar conversas do usuário
@router.get("/conversations")
async def get_conversations(
    current_user: User = Depends(get_current_user)
):
    # Conversas onde usuário é buyer OU seller
    conversations = await db.execute(
        select(Conversation)
        .where(
            (Conversation.buyer_id == current_user.id) |
            (Conversation.seller_id == current_user.id)
        )
        .order_by(Conversation.last_message_at.desc())
    )
    return {"conversations": conversations.scalars().all()}

# Buscar mensagens de conversa
@router.get("/conversations/{conversation_id}/messages")
async def get_messages(
    conversation_id: UUID,
    current_user: User = Depends(get_current_user),
    limit: int = Query(50, le=100)
):
    conversation = await get_conversation_or_404(conversation_id)
    
    # Autorização
    if conversation.buyer_id != current_user.id and \
       conversation.seller_id != current_user.id:
        raise HTTPException(status_code=403)
    
    messages = await db.execute(
        select(Message)
        .where(Message.conversation_id == conversation_id)
        .order_by(Message.created_at.desc())
        .limit(limit)
    )
    
    # Marcar como lida se for o destinatário
    unreads = await db.execute(
        select(Message)
        .where(
            (Message.conversation_id == conversation_id) &
            (Message.sender_id != current_user.id) &
            (Message.read == False)
        )
    )
    
    for msg in unreads.scalars():
        msg.read = True
        msg.read_at = datetime.utcnow()
    
    await db.commit()
    
    return {"messages": messages.scalars().all()}

# Enviar mensagem
@router.post("/conversations/{conversation_id}/messages")
async def send_message(
    conversation_id: UUID,
    data: MessageRequest,  # { "content": "..." }
    current_user: User = Depends(get_current_user)
):
    # ... criar message, atualizar conversation, etc
```

**Testes**
- [ ] Iniciar conversa cria conversation e message
- [ ] Não permite conversar consigo mesmo
- [ ] GET retorna mensagens em ordem correta
- [ ] PUT marca como lida
- [ ] Notificação criada para vendedor

---

### B3.2 — Sistema de Avaliações (Reviews)
**Duração**: 1.5 dias  
**Prioridade**: 🟡 Média  
**Esforço**: 8h  

**Objetivo**
Permitir avaliação de vendedores.

**Especificação Técnica**

**Tabela**
```python
class Review(Base):
    __tablename__ = "olxique_reviews"
    
    id = Column(UUID, primary_key=True)
    item_id = Column(UUID, ForeignKey("olxique_items.id"))
    reviewer_id = Column(UUID, ForeignKey("users.id"))  # quem avalia
    seller_id = Column(UUID, ForeignKey("users.id"))    # quem é avaliado
    rating = Column(Integer)  # 1-5 stars
    comment = Column(String(500))
    created_at = Column(DateTime, default=datetime.utcnow)
```

**Endpoints**

```python
@router.post("/items/{item_id}/review")
async def create_review(
    item_id: UUID,
    data: ReviewRequest,  # { "rating": 5, "comment": "..." }
    current_user: User = Depends(get_current_user)
):
    item = await get_item_or_404(item_id)
    
    # Validações
    if item.owner_id == current_user.id:
        raise HTTPException(status_code=403, detail="Não pode avaliar a si mesmo")
    
    if data.rating < 1 or data.rating > 5:
        raise HTTPException(status_code=422, detail="Rating deve ser 1-5")
    
    # Verificar se já tem review
    existing = await db.execute(
        select(Review).where(
            (Review.item_id == item_id) &
            (Review.reviewer_id == current_user.id)
        )
    )
    if existing.scalars().first():
        raise HTTPException(status_code=400, detail="Você já avaliou este item")
    
    review = Review(
        item_id=item_id,
        reviewer_id=current_user.id,
        seller_id=item.owner_id,
        rating=data.rating,
        comment=data.comment
    )
    db.add(review)
    await db.commit()
    
    # Criar notificação
    await create_notification(
        user_id=item.owner_id,
        type="new_review",
        title="Nova avaliação",
        description=f"{current_user.nome_completo} avaliou: ⭐ {data.rating}"
    )

@router.get("/users/{user_id}/reviews")
async def get_user_reviews(user_id: UUID):
    reviews = await db.execute(
        select(Review)
        .where(Review.seller_id == user_id)
        .order_by(Review.created_at.desc())
    )
    
    all_reviews = reviews.scalars().all()
    avg_rating = sum(r.rating for r in all_reviews) / len(all_reviews) if all_reviews else 0
    
    return {
        "average_rating": avg_rating,
        "total_reviews": len(all_reviews),
        "reviews": all_reviews
    }
```

**Testes**
- [ ] Cria review com sucesso
- [ ] Valida rating 1-5
- [ ] Rejeita review duplicada
- [ ] Calcula média corretamente

---

### B3.3 — Sistema de Ofertas (Offers)
**Duração**: 1.5 dias  
**Prioridade**: 🟡 Média  
**Esforço**: 8h  

**Objetivo**
Permitir negociação de preço.

**Especificação Técnica**

**Tabela**
```python
class Offer(Base):
    __tablename__ = "olxique_offers"
    
    id = Column(UUID, primary_key=True)
    item_id = Column(UUID, ForeignKey("olxique_items.id"))
    buyer_id = Column(UUID, ForeignKey("users.id"))
    offered_price = Column(Float)
    status = Column(String(20))  # pending, accepted, rejected, expired
    created_at = Column(DateTime, default=datetime.utcnow)
    expires_at = Column(DateTime)  # 7 dias após criação
    responded_at = Column(DateTime, nullable=True)
```

**Endpoints**

```python
# Fazer oferta
@router.post("/items/{item_id}/offer")
async def create_offer(
    item_id: UUID,
    data: OfferRequest,  # { "offered_price": 1200 }
    current_user: User = Depends(get_current_user)
):
    item = await get_item_or_404(item_id)
    
    if item.owner_id == current_user.id:
        raise HTTPException(status_code=403)
    
    if data.offered_price <= 0:
        raise HTTPException(status_code=422)
    
    # Uma oferta pendente por usuário
    existing = await db.execute(
        select(Offer).where(
            (Offer.item_id == item_id) &
            (Offer.buyer_id == current_user.id) &
            (Offer.status == "pending")
        )
    )
    if existing.scalars().first():
        raise HTTPException(status_code=400, detail="Você já tem uma oferta pendente")
    
    offer = Offer(
        item_id=item_id,
        buyer_id=current_user.id,
        offered_price=data.offered_price,
        expires_at=datetime.utcnow() + timedelta(days=7)
    )
    db.add(offer)
    await db.commit()
    
    # Notificar vendedor
    await create_notification(
        user_id=item.owner_id,
        type="new_offer",
        title="Nova oferta",
        description=f"Oferta de R$ {data.offered_price:.2f}"
    )

# Listar ofertas (apenas para seller)
@router.get("/items/{item_id}/offers")
async def get_item_offers(
    item_id: UUID,
    current_user: User = Depends(get_current_user)
):
    item = await get_item_or_404(item_id)
    if item.owner_id != current_user.id:
        raise HTTPException(status_code=403)
    
    offers = await db.execute(
        select(Offer)
        .where(Offer.item_id == item_id)
        .order_by(Offer.created_at.desc())
    )
    return {"offers": offers.scalars().all()}

# Aceitar oferta
@router.put("/offers/{offer_id}/accept")
async def accept_offer(
    offer_id: UUID,
    current_user: User = Depends(get_current_user)
):
    offer = await get_offer_or_404(offer_id)
    item = await get_item_or_404(offer.item_id)
    
    if item.owner_id != current_user.id:
        raise HTTPException(status_code=403)
    
    offer.status = "accepted"
    offer.responded_at = datetime.utcnow()
    
    # Rejeitar outras ofertas
    other_offers = await db.execute(
        select(Offer).where(
            (Offer.item_id == offer.item_id) &
            (Offer.id != offer_id) &
            (Offer.status == "pending")
        )
    )
    for other in other_offers.scalars():
        other.status = "rejected"
        other.responded_at = datetime.utcnow()
    
    await db.commit()
    
    # Notificar buyer
    await create_notification(
        user_id=offer.buyer_id,
        type="offer_accepted",
        title="Oferta aceita!",
        description=f"Sua oferta de R$ foi aceita"
    )
```

**Testes**
- [ ] Criar oferta com sucesso
- [ ] Rejeita oferta negativa
- [ ] Limite de uma pendente por usuário
- [ ] Aceitar rejeita outras

---

### B3.4 — Exportação de Dados
**Duração**: 1 dia  
**Prioridade**: 🟡 Média  
**Esforço**: 5h  

**Objetivo**
Exportar anúncios do usuário em CSV.

**Especificação Técnica**

**Request**
```
GET /olxique/items/my/export?format=csv
Authorization: Bearer <token>
```

**Response (200 - CSV)**
```
título,descrição,categoria,preço,condição,status,visualizações,criado_em,link
iPhone 12,Nunca foi usado,Eletrônicos,1500.00,novo,ativo,342,2024-02-01,https://...
```

**Implementação**

```python
import csv
from io import StringIO

@router.get("/items/my/export")
async def export_items(
    format: str = Query("csv", regex="^(csv|json)$"),
    current_user: User = Depends(get_current_user)
):
    items = await db.execute(
        select(Item).where(Item.owner_id == current_user.id)
    )
    items = items.scalars().all()
    
    if format == "csv":
        output = StringIO()
        writer = csv.writer(output)
        
        # Header
        writer.writerow([
            "título", "descrição", "categoria", "preço",
            "condição", "status", "visualizações", "criado_em", "link"
        ])
        
        # Rows
        for item in items:
            category = await get_category(item.category_id)
            writer.writerow([
                item.title,
                item.description,
                category.name,
                f"{item.price:.2f}",
                item.condition,
                "ativo" if item.is_active else "pausado",
                item.views,
                item.created_at.isoformat(),
                f"https://example.com/olxique/items/{item.id}"
            ])
        
        return StreamingResponse(
            iter([output.getvalue()]),
            media_type="text/csv",
            headers={
                "Content-Disposition": f"attachment; filename=meus-anuncios.csv"
            }
        )
```

**Testes**
- [ ] CSV gerado com estrutura correta
- [ ] Dados corretos no arquivo
- [ ] Download funciona

---

## FASE 4: TESTES (10 dias úteis)

### B4.1 — Testes Unitários (pytest)
**Duração**: 5 dias  
**Prioridade**: 🔴 Crítica  
**Esforço**: 25h  

**Setup**
```bash
# requirements-dev.txt
pytest==7.4.0
pytest-asyncio==0.21.1
pytest-cov==4.1.0
factory-boy==3.3.0
```

**Estrutura**
```
backend/security/tests/
├── __init__.py
├── conftest.py  # fixtures
├── factories.py  # factories
├── unit/
│   ├── test_auth.py
│   ├── test_items.py
│   ├── test_users.py
│   └── test_search.py
└── integration/
    ├── test_auth_flow.py
    └── test_olxique_flow.py
```

**Testes Mínimos**
- Autenticação: 5 testes
- CRUD Items: 8 testes
- Busca/Filtros: 5 testes
- Favoritos: 4 testes
- Validação: 5 testes
- Total: 27 testes unitários

**Exemplo**
```python
import pytest
from app.services import auth_service
from app.schemas import UserCreateRequest

@pytest.fixture
async def test_user_data():
    return {
        "email": "test@test.com",
        "password": "Test123!@",
        "nome_completo": "Teste User"
    }

@pytest.mark.asyncio
async def test_register_valid_user(test_user_data):
    user = await auth_service.create_user(test_user_data)
    assert user.email == test_user_data["email"]
    assert user.is_active == True

@pytest.mark.asyncio
async def test_register_weak_password():
    with pytest.raises(ValueError):
        await auth_service.create_user({
            "email": "test@test.com",
            "password": "123",  # fraca
            "nome_completo": "Test"
        })
```

---

### B4.2 — Testes de Integração
**Duração**: 3 dias  
**Prioridade**: 🔴 Crítica  
**Esforço**: 15h  

**Objetivo**
Testar endpoints E2E com database real.

**Exemplo**
```python
@pytest.mark.asyncio
async def test_create_item_flow(client, auth_token):
    # 1. Criar item
    response = client.post(
        "/olxique/items",
        headers={"Authorization": f"Bearer {auth_token}"},
        json={
            "title": "iPhone 12",
            "description": "Novo",
            "category_id": "...",
            "price": 1500,
            "condition": "novo"
        }
    )
    assert response.status_code == 201
    item_id = response.json()["id"]
    
    # 2. Buscar item
    response = client.get(f"/olxique/items/{item_id}")
    assert response.status_code == 200
    assert response.json()["title"] == "iPhone 12"
    
    # 3. Favoritar
    response = client.post(
        f"/olxique/items/{item_id}/favorite",
        headers={"Authorization": f"Bearer {other_token}"}
    )
    assert response.status_code == 200
    
    # 4. Verificar em favoritos
    response = client.get(
        "/olxique/items/favorites",
        headers={"Authorization": f"Bearer {other_token}"}
    )
    assert item_id in [fav["id"] for fav in response.json()]
```

---

### B4.3 — Testes E2E (Opcional Fase 1)
Pode ser adiado para Fase 4 final se houver pressão de prazo.

---

## 📊 RESUMO DE HORAS

| Fase | Tarefa | Dev/Dias | Horas |
|------|--------|----------|-------|
| **1** | B1.1-B1.5 | 5 dias | 19h |
| **2** | B2.1-B2.5 | 6 dias | 28h |
| **3** | B3.1-B3.4 | 8 dias | 31h |
| **4** | B4.1-B4.3 + Refinar | 10 dias | 40h |
| **TOTAL** | | **29 dias** | **118h** |

**Estimativa Realista**: 6 semanas com 1 dev dedicated

---

## ✅ CHECKLIST FINAL

- [ ] Todos os endpoints implementados
- [ ] 70%+ testes
- [ ] Documentação Swagger atualizada
- [ ] Code review aprovado
- [ ] Deploy em staging validado
- [ ] Performance OK (p95 < 500ms)
- [ ] Security review passed
- [ ] Backup strategy em lugar

