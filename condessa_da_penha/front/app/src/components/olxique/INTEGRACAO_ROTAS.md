# 🔧 Integração de Rotas - OLXique

## 📦 Novas Páginas Criadas

As seguintes páginas foram criadas e precisam ser integradas ao sistema de rotas:

### Páginas Principais
1. **CreateAdPage.jsx** - Criar novo anúncio
2. **ProductDetailPage.jsx** - Detalhes do produto
3. **MyAdsPage.jsx** - Gerenciar meus anúncios
4. **FavoritesPage.jsx** - Meus favoritos
5. **OLXiqueHomePage.jsx** - Página principal (já existe)

### Componentes Criados
1. **ImageUploader.jsx** - Upload de múltiplas imagens
2. **AdForm.jsx** - Formulário de anúncio
3. **ImageGallery.jsx** - Galeria de imagens com lightbox
4. **SellerInfo.jsx** - Informações do vendedor
5. **QuickFilters.jsx** - Filtros avançados
6. **ProductCard.jsx** - Card de produto (atualizado com favoritos)

---

## 🛣️ Configuração de Rotas

Adicione as seguintes rotas no arquivo principal de rotas (ex: `App.jsx` ou `main.jsx`):

```javascript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import das páginas OLXique
import OLXiqueHomePage from './components/olxique/OLXiqueHomePage';
import CreateAdPage from './components/olxique/CreateAdPage';
import ProductDetailPage from './components/olxique/ProductDetailPage';
import MyAdsPage from './components/olxique/MyAdsPage';
import FavoritesPage from './components/olxique/FavoritesPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Rotas existentes... */}
        
        {/* Rotas OLXique */}
        <Route path="/OLXique" element={<OLXiqueHomePage />} />
        <Route path="/OLXique/novo" element={<CreateAdPage />} />
        <Route path="/OLXique/produto/:id" element={<ProductDetailPage />} />
        <Route path="/OLXique/meus-anuncios" element={<MyAdsPage />} />
        <Route path="/OLXique/favoritos" element={<FavoritesPage />} />
      </Routes>
    </Router>
  );
}

export default App;
```

---

## 🔗 Links de Navegação

Atualize o header/menu principal para incluir os links:

```javascript
<nav>
  <Link to="/OLXique">OLXique</Link>
  <Link to="/OLXique/novo">Anunciar</Link>
  <Link to="/OLXique/meus-anuncios">Meus Anúncios</Link>
  <Link to="/OLXique/favoritos">Favoritos</Link>
</nav>
```

---

## 🔐 Rotas Protegidas (Opcional)

Para proteger rotas que requerem autenticação:

```javascript
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

// Uso:
<Route 
  path="/OLXique/novo" 
  element={
    <ProtectedRoute>
      <CreateAdPage />
    </ProtectedRoute>
  } 
/>
```

---

## 🗄️ Migração do Banco de Dados

Execute a migração SQL para criar as novas tabelas:

```bash
cd backend/security
psql -U seu_usuario -d seu_banco < migrations/001_add_olxique_improvements.sql
```

Ou execute manualmente:

```sql
-- Adicionar novos campos
ALTER TABLE items 
ADD COLUMN IF NOT EXISTS views_count INTEGER NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN IF NOT EXISTS contact_whatsapp VARCHAR(20),
ADD COLUMN IF NOT EXISTS contact_internal BOOLEAN NOT NULL DEFAULT true;

-- Criar tabela de imagens
CREATE TABLE IF NOT EXISTS olxique_images (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    image_path VARCHAR NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Criar tabela de favoritos
CREATE TABLE IF NOT EXISTS olxique_favorites (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES moradores(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, item_id)
);

-- Criar índices
CREATE INDEX IF NOT EXISTS ix_itemimages_item_order ON olxique_images (item_id, "order");
CREATE INDEX IF NOT EXISTS ix_favorites_user_created ON olxique_favorites (user_id, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS ix_favorites_unique ON olxique_favorites (user_id, item_id);
```

---

## 📡 Endpoints da API

Verifique se os seguintes endpoints estão funcionando:

### Items
- `GET /items/` - Listar itens (com filtros)
- `POST /items/` - Criar item (multipart/form-data)
- `GET /items/{id}` - Detalhes do item
- `PUT /items/{id}` - Atualizar item
- `DELETE /items/{id}` - Deletar item
- `PUT /items/{id}/pause?is_active=true/false` - Pausar/ativar

### Favoritos
- `POST /items/{id}/favorite` - Favoritar/desfavoritar
- `GET /items/my/favorites` - Meus favoritos

### Meus Anúncios
- `GET /items/my/items?status_filter=active/paused/all` - Meus anúncios

---

## ✅ Checklist de Integração

- [ ] Rotas adicionadas no arquivo de rotas principal
- [ ] Links de navegação atualizados
- [ ] Migração do banco executada
- [ ] Backend rodando na porta 3003
- [ ] Frontend configurado com proxy (se necessário)
- [ ] Testar criação de anúncio
- [ ] Testar visualização de produto
- [ ] Testar favoritar/desfavoritar
- [ ] Testar gerenciamento de anúncios
- [ ] Testar filtros e ordenação
- [ ] Verificar responsividade mobile

---

## 🎨 Componentes Responsivos

Todos os componentes foram criados com Tailwind CSS e são responsivos por padrão. Classes utilizadas:

- `sm:` - Small devices (≥640px)
- `md:` - Medium devices (≥768px)
- `lg:` - Large devices (≥1024px)
- `xl:` - Extra large devices (≥1280px)

---

## 🐛 Troubleshooting

### Erro de CORS
Configure o backend para aceitar requisições do frontend:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # URL do frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Imagens não carregam
Verifique se a pasta `uploads/` está acessível e configure o backend para servir arquivos estáticos:

```python
from fastapi.staticfiles import StaticFiles

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")
```

### Token expirado
Implemente refresh token ou aumente o tempo de expiração do JWT no backend.

---

## 📞 Suporte

Se tiver problemas, verifique:
1. Console do navegador para erros JS
2. Logs do backend para erros da API
3. Network tab para ver as requisições HTTP
4. Estado do banco de dados

---

**Última atualização:** 24/10/2025

