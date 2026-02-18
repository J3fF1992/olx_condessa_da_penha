# Frontend - Condessa da Penha

## Visão Geral

O frontend do ecossistema Condessa da Penha é uma **Single Page Application (SPA)** construída com **React 18** e **Vite**, oferecendo uma experiência moderna e responsiva para os moradores do condomínio.

## Tecnologias Principais

- **React 18.2.0** - Biblioteca JavaScript para interfaces
- **Vite 4.4.0** - Build tool e servidor de desenvolvimento
- **Tailwind CSS 3.3.0** - Framework CSS utilitário
- **React Router DOM 7.6.3** - Roteamento client-side
- **Axios 1.11.0** - Cliente HTTP para API
- **Chakra UI 3.25.0** - Biblioteca de componentes
- **Lucide React 0.541.0** - Ícones modernos

## Estrutura do Projeto

```
front/app/
├── src/
│   ├── components/
│   │   ├── auth/              # Autenticação
│   │   │   └── LoginPage.jsx
│   │   ├── olxique/           # Marketplace
│   │   │   ├── components/
│   │   │   │   ├── AdBanner.jsx
│   │   │   │   ├── AdCard.jsx
│   │   │   │   ├── ProductCard.jsx
│   │   │   │   └── ...
│   │   │   └── OLXiqueHomePage.jsx
│   │   ├── ui/                # Componentes reutilizáveis
│   │   │   ├── button.jsx
│   │   │   └── dialog.jsx
│   │   ├── AppHeader.jsx      # Cabeçalho
│   │   ├── AppFooter.jsx      # Rodapé
│   │   ├── ServiceCard.jsx    # Card de serviços
│   │   └── ...
│   ├── App.jsx                # Componente principal
│   ├── HomePage.jsx           # Página inicial
│   ├── main.jsx               # Ponto de entrada
│   └── index.css              # Estilos globais
├── public/                    # Assets estáticos
│   ├── image/                 # Imagens
│   ├── video/                 # Vídeos
│   └── olxique/              # Assets específicos
├── package.json              # Dependências
├── vite.config.js            # Configuração do Vite
└── tailwind.config.js        # Configuração do Tailwind
```

## Arquitetura de Componentes

### 1. **Estrutura Hierárquica**
```
App
├── AppHeader (Navegação)
├── Routes (Roteamento)
│   ├── HomePage (Página inicial)
│   ├── WeFoodPage (Delivery)
│   ├── XuittwerPage (Comunicação)
│   ├── ReclameAliPage (Reclamações)
│   ├── OLXiquePage (Marketplace)
│   ├── InformePage (Comunicados)
│   ├── LoginPage (Autenticação)
│   └── SignupPage (Cadastro)
└── AppFooter (Rodapé)
```

### 2. **Componentes por Módulo**

#### Autenticação (`/auth/`)
- **LoginPage.jsx**: Interface de login
- **SignupPage.jsx**: Interface de cadastro
- Integração com JWT tokens
- Validação de formulários

#### Marketplace (`/olxique/`)
- **OLXiqueHomePage.jsx**: Página principal do marketplace
- **ProductCard.jsx**: Card de produto
- **AdBanner.jsx**: Banner de anúncios
- **ProductGrid.jsx**: Grid de produtos
- **SideMenu.jsx**: Menu lateral

#### UI Components (`/ui/`)
- **button.jsx**: Botões reutilizáveis
- **dialog.jsx**: Modais e diálogos
- **ServiceCard.jsx**: Cards de serviços

## Roteamento

### Configuração do React Router
```jsx
// App.jsx
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/WeFood" element={<WeFoodPage />} />
  <Route path="/Xuittwer" element={<Xuittwer />} />
  <Route path="/ReclameAli" element={<ReclameAliPage />} />
  <Route path="/OLXique" element={<OLXiquePage />} />
  <Route path="/Informe" element={<Informe />} />
  <Route path="/login" element={<LoginPage />} />
  <Route path="/signup" element={<SignupPage />} />
</Routes>
```

### Navegação
- **Header**: Navegação principal
- **Footer**: Links e informações
- **Breadcrumbs**: Navegação contextual
- **Sidebar**: Menu lateral (marketplace)

## Páginas Principais

### 1. **HomePage.jsx**
```jsx
// Página inicial com vídeo de fundo
<section className="relative h-screen">
  <video autoPlay loop muted>
    <source src="/video/condominio.mp4" type="video/mp4" />
  </video>
  <div className="absolute inset-0 bg-black opacity-50"></div>
  <div className="relative z-20">
    <h1>Bem-vindo à Condessa Da Penha</h1>
    <p>Sua plataforma completa para viver e se conectar</p>
  </div>
</section>
```

### 2. **OLXiqueHomePage.jsx**
- Marketplace interno
- Listagem de produtos
- Filtros por categoria
- Sistema de busca
- Upload de imagens

### 3. **WeFoodPage.jsx**
- Acompanhamento de pedidos
- Histórico de deliveries
- Status em tempo real

### 4. **XuittwerPage.jsx**
- Feed de mensagens
- Comunicação entre moradores
- Notificações

## Estilização

### Tailwind CSS
```jsx
// Classes utilitárias
<div className="bg-gray-100 p-4 rounded-lg shadow-md">
  <h2 className="text-2xl font-bold text-gray-900 mb-4">
    Título
  </h2>
  <p className="text-gray-600">
    Descrição
  </p>
</div>
```

### Configuração Personalizada
```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        secondary: '#your-color'
      }
    }
  }
}
```

### Componentes Responsivos
```jsx
// Grid responsivo
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  <ServiceCard />
  <ServiceCard />
  <ServiceCard />
</div>
```

## Integração com Backend

### Cliente HTTP (Axios)
```javascript
// Configuração base
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3003',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para tokens
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Autenticação
```javascript
// Login
const login = async (credentials) => {
  try {
    const response = await api.post('/login', credentials);
    localStorage.setItem('token', response.data.access_token);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Logout
const logout = () => {
  localStorage.removeItem('token');
  window.location.href = '/login';
};
```

### Operações CRUD
```javascript
// Buscar itens
const getItems = async () => {
  const response = await api.get('/items');
  return response.data;
};

// Criar item
const createItem = async (itemData) => {
  const response = await api.post('/items', itemData);
  return response.data;
};

// Atualizar item
const updateItem = async (id, itemData) => {
  const response = await api.put(`/items/${id}`, itemData);
  return response.data;
};
```

## Componentes Reutilizáveis

### ServiceCard.jsx
```jsx
export default function ServiceCard({ title, description, icon, to }) {
  return (
    <Link to={to} className="block">
      <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
        <div className="flex items-center mb-4">
          {icon}
          <h3 className="text-xl font-semibold ml-3">{title}</h3>
        </div>
        <p className="text-gray-600">{description}</p>
      </div>
    </Link>
  );
}
```

### AppHeader.jsx
```jsx
export default function AppHeader() {
  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">
            Condessa da Penha
          </Link>
          <div className="space-x-4">
            <Link to="/login">Login</Link>
            <Link to="/signup">Cadastro</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
```

## Assets e Mídia

### Estrutura de Assets
```
public/
├── image/
│   ├── condessa_2.png
│   ├── central.png
│   ├── location-pin.png
│   └── ...
├── video/
│   ├── condominio.mp4
│   └── gato_fundo2.mp4
└── olxique/
    ├── olxique-favicon.ico
    └── olxique-icon.png
```

### Otimização de Imagens
- Compressão automática
- Formatos modernos (WebP)
- Lazy loading
- Responsive images

## Performance

### Code Splitting
```javascript
// Lazy loading de componentes
const WeFoodPage = lazy(() => import('./components/WeFoodPage'));
const OLXiquePage = lazy(() => import('./components/olxique/OLXiqueHomePage'));

// Uso com Suspense
<Suspense fallback={<div>Loading...</div>}>
  <WeFoodPage />
</Suspense>
```

### Otimizações
- **Bundle splitting**: Separação de código por rota
- **Tree shaking**: Remoção de código não utilizado
- **Minificação**: Compressão de assets
- **Caching**: Cache de assets estáticos

## Configuração de Desenvolvimento

### Vite Configuration
```javascript
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:3003',
        changeOrigin: true
      }
    }
  }
});
```

### Scripts de Desenvolvimento
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

## Deploy e Build

### Build de Produção
```bash
npm run build
```

### Configuração de Deploy
```json
// vercel.json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build"
    }
  ]
}
```

## Próximas Implementações

### 1. **State Management**
- Redux Toolkit ou Zustand
- Cache de dados
- Estado global da aplicação

### 2. **PWA Features**
- Service Workers
- Offline support
- Push notifications

### 3. **Testing**
- Jest para testes unitários
- React Testing Library
- Cypress para E2E

### 4. **Accessibility**
- ARIA labels
- Keyboard navigation
- Screen reader support

### 5. **Internationalization**
- React i18next
- Múltiplos idiomas
- Localização de datas e números
