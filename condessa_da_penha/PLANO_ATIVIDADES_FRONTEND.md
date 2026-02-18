# 🎨 PLANO DE ATIVIDADES - DESENVOLVEDOR FRONTEND

**Atribuído a**: Dev Frontend  
**Data de Início**: 18 de fevereiro de 2026  
**Duração Total**: 31 dias úteis  
**Versão**: 1.0

---

## 📋 RESUMO DAS RESPONSABILIDADES

Você é responsável pela implementação de todas as interfaces de usuário, integração com API e experiência visual. Prioridade: **UX fluida, Performance, Acessibilidade**.

### KPIs (Key Performance Indicators)
- Cobertura de testes: 60%+
- LCP (Largest Contentful Paint): < 2.5s
- CLS (Cumulative Layout Shift): < 0.1
- Zero console errors
- Acessibilidade: WCAG 2.1 AA

---

## 🚀 ATIVIDADES POR FASE

---

## FASE 1: ÁREA DO USUÁRIO LOGADO (10 dias úteis)

### F1.1 — Atualizar UserDashboard.jsx
**Duração**: 2 dias  
**Prioridade**: 🔴 Crítica  
**Esforço**: 10h  

**Objetivo**
Remover dados mockados, integrar com API real, melhorar UX.

**Análise Atual**
```jsx
// ❌ Antes (mockado)
const [stats] = useState({
  totalAds: 15,
  activeAds: 12,
  totalViews: 342,
  totalFavorites: 28
});
```

**Especificação Alvo**

**Componentes Necessários**
1. **Skeleton Loading** — Enquanto carrega
   ```jsx
   <div className="grid grid-cols-4 gap-4">
     {[...Array(4)].map(i => (
       <div key={i} className="animate-pulse bg-gray-200 h-20 rounded" />
     ))}
   </div>
   ```

2. **Stats Cards** — Exibir estatísticas reais
   ```jsx
   <StatCard
     icon="📦"
     label="Anúncios Ativos"
     value={stats.active_ads}
     trend={+2}
   />
   ```

3. **Error Boundary** — Tratar falhas graciosamente
   ```jsx
   {error && (
     <div className="p-4 bg-red-100 text-red-700 rounded">
       Erro ao carregar dados: {error.message}
       <button onClick={handler.refetch}>Tentar novamente</button>
     </div>
   )}
   ```

4. **Gráfico de Visualizações** — Chart.js ou Recharts
   ```jsx
   <ResponsiveContainer width="100%" height={300}>
     <LineChart data={viewsTrend}>
       <CartesianGrid strokeDasharray="3 3" />
       <XAxis dataKey="date" />
       <YAxis />
       <Tooltip />
       <Line type="monotone" dataKey="views" stroke="#3b82f6" />
     </LineChart>
   </ResponsiveContainer>
   ```

5. **Quick Actions** — Links para páginas comuns
   ```jsx
   <div className="grid grid-cols-3 gap-3">
     <QuickAction icon="➕" label="Criar Anúncio" to="/criar-anuncio" />
     <QuickAction icon="❤️" label="Favoritos" to="/favoritos" />
     <QuickAction icon="⚙️" label="Configurações" to="/configuracoes" />
   </div>
   ```

**Implementação**

```jsx
// src/components/UserDashboard.jsx
import { useQuery } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useState } from 'react';

export function UserDashboard() {
  const { data: stats, isLoading, error, refetch } = useQuery({
    queryKey: ['user-stats'],
    queryFn: async () => {
      const res = await fetch('/api/users/me/stats', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error(res.statusText);
      return res.json();
    },
    staleTime: 5 * 60 * 1000, // 5 min cache
    retry: 2
  });

  if (isLoading) return <LoadingSkeleton />;
  
  if (error) return (
    <div className="p-4 bg-red-100 text-red-700 rounded">
      <p>{error.message}</p>
      <button onClick={() => refetch()} className="mt-2 px-4 py-2 bg-red-600 text-white rounded">
        Tentar novamente
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header com greeting */}
      <div>
        <h1 className="text-3xl font-bold">Bem-vindo, {user.nome_completo}!</h1>
        <p className="text-gray-600">Últimas 24 horas</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          icon="📦"
          label="Anúncios Ativos"
          value={stats.active_ads}
          total={stats.total_ads}
        />
        <StatCard
          icon="👁️"
          label="Visualizações"
          value={stats.total_views}
          trend={stats.views_trend}
        />
        <StatCard
          icon="❤️"
          label="Favoritados"
          value={stats.total_favorites}
        />
        <StatCard
          icon="📊"
          label="Taxa de Conversão"
          value={`${((stats.total_favorites / stats.total_views) * 100).toFixed(1)}%`}
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Ações Rápidas</h2>
        <div className="grid grid-cols-3 gap-3">
          <QuickAction icon="➕" label="Criar Anúncio" to="/olxique/criar" />
          <QuickAction icon="❤️" label="Favoritos" to="/favoritos" />
          <QuickAction icon="🛍️" label="Meus Anúncios" to="/meus-anuncios" />
        </div>
      </div>

      {/* Activity Chart */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Visualizações (Últimos 30 dias)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={stats.views_per_day || []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
            />
            <YAxis />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="views" 
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recently Created */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Anúncios Recentes</h2>
        <RecentItems items={stats.recent_items} />
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-8 bg-gray-200 rounded w-1/3 animate-pulse" />
      <div className="grid grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 bg-gray-200 rounded animate-pulse" />
        ))}
      </div>
      <div className="h-64 bg-gray-200 rounded animate-pulse" />
    </div>
  );
}

function StatCard({ icon, label, value, total, trend }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-600 text-sm">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {total && <p className="text-gray-500 text-xs mt-1">de {total}</p>}
        </div>
        <div className="text-2xl">{icon}</div>
      </div>
      {trend !== undefined && (
        <div className={`text-xs mt-2 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% vs semana anterior
        </div>
      )}
    </div>
  );
}

function QuickAction({ icon, label, to }) {
  return (
    <Link
      to={to}
      className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg hover:shadow-md transition cursor-pointer"
    >
      <span className="text-3xl mb-2">{icon}</span>
      <span className="text-sm font-medium text-center">{label}</span>
    </Link>
  );
}
```

**Instalações Necessárias**
```bash
npm install @tanstack/react-query recharts
```

**Testes**
- [ ] Skeleton loading aparece enquanto carrega
- [ ] Dados carregam da API após 2s
- [ ] Error message aparece em caso de erro
- [ ] Refetch button funciona
- [ ] Links de quick action redirecionam
- [ ] Responsivo em mobile

**Critério de Aceitação**
- [ ] Component renderiza sem errors
- [ ] API é chamada com token correto
- [ ] Cache funciona (5 min)
- [ ] LCP < 2.5s
- [ ] Acessível (ARIA labels)

---

### F1.2 — Refatorar MyAds.jsx
**Duração**: 2 dias  
**Prioridade**: 🔴 Crítica  
**Esforço**: 10h  

**Objetivo**
Mostrar anúncios inline, não redirecionar, adicionar ações (editar, pausar, deletar).

**Análise Atual**
```jsx
// ❌ Antes (apenas redireciona)
export function MyAds() {
  return <Navigate to="/olxique/meus-anuncios" />;
}
```

**Especificação Alvo**

**Funcionalidades**
1. **Listar Anúncios do Usuário**
   - Buscar de GET /olxique/items/my
   - Mostrar em cards com imagem, título, preço, status
   - Paginação ou infinite scroll

2. **Filtros**
   - Todos, Ativos, Pausados, Vendidos
   - Guardar filtro em localStorage

3. **Ações por Card**
   - ✏️ Editar
   - ⏸️ Pausar/Ativar
   - 🗑️ Deletar (com confirmação)
   - 📊 Ver Analytics
   - 🔗 Compartilhar

4. **Estados Visuais**
   - Badge "Ativo" / "Pausado" / "Vendido"
   - Contador de visualizações
   - Data de criação

**Implementação**

```jsx
// src/components/MyAds.jsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Card, Badge, Button, Modal } from './ui';

const FILTER_OPTIONS = ['todos', 'activos', 'pausados', 'vendidos'];

export function MyAds() {
  const [filter, setFilter] = useState(
    localStorage.getItem('myads-filter') || 'todos'
  );
  const [deleteTarget, setDeleteTarget] = useState(null);
  const queryClient = useQueryClient();

  // Fetch ads
  const { data: ads, isLoading, error, refetch } = useQuery({
    queryKey: ['my-ads', filter],
    queryFn: async () => {
      const status = filter === 'todos' ? '' : filter;
      const res = await fetch(
        `/olxique/items/my${status ? `?status=${status}` : ''}`,
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      if (!res.ok) throw new Error('Erro ao carregar anúncios');
      const data = await res.json();
      return data.items;
    },
    staleTime: 2 * 60 * 1000, // 2 min
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`/olxique/items/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Erro ao deletar');
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['my-ads']);
      setDeleteTarget(null);
    }
  });

  // Pause/Unpause mutation
  const toggleMutation = useMutation({
    mutationFn: async ({ id, is_active }) => {
      const res = await fetch(`/olxique/items/${id}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ is_active: !is_active })
      });
      if (!res.ok) throw new Error('Erro ao atualizar');
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['my-ads']);
    }
  });

  // Filters
  const filteredAds = ads?.filter(ad => {
    if (filter === 'todos') return true;
    if (filter === 'activos') return ad.is_active;
    if (filter === 'pausados') return !ad.is_active;
    if (filter === 'vendidos') return ad.status === 'sold';
    return true;
  });

  if (isLoading) return <LoadingSkeleton count={6} />;
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Meus Anúncios</h1>
        <p className="text-gray-600">Total: {filteredAds?.length || 0}</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {FILTER_OPTIONS.map(opt => (
          <button
            key={opt}
            onClick={() => {
              setFilter(opt);
              localStorage.setItem('myads-filter', opt);
            }}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
              filter === opt
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            {opt.charAt(0).toUpperCase() + opt.slice(1)}
          </button>
        ))}
      </div>

      {/* Empty State */}
      {!filteredAds || filteredAds.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">Nenhum anúncio nesta categoria</p>
          <Link to="/olxique/criar" className="mt-4 inline-block px-6 py-2 bg-blue-600 text-white rounded">
            Criar anúncio
          </Link>
        </div>
      ) : (
        /* Ads Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAds.map(ad => (
            <AdCard
              key={ad.id}
              ad={ad}
              onEdit={() => navigate(`/olxique/editar/${ad.id}`)}
              onToggle={() => toggleMutation.mutate({ id: ad.id, is_active: ad.is_active })}
              onDelete={() => setDeleteTarget(ad)}
              onViewAnalytics={() => navigate(`/olxique/${ad.id}/analytics`)}
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <Modal
          title="Deletar Anúncio"
          desc={`Tem certeza que deseja deletar "${deleteTarget.title}"? Esta ação não pode ser desfeita.`}
          onConfirm={() => deleteMutation.mutate(deleteTarget.id)}
          onCancel={() => setDeleteTarget(null)}
          loading={deleteMutation.isPending}
          danger
        />
      )}
    </div>
  );
}

function AdCard({ ad, onEdit, onToggle, onDelete, onViewAnalytics }) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden group">
      {/* Image */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img
          src={ad.images?.[0] || '/placeholder.jpg'}
          alt={ad.title}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
        {/* Badge */}
        <Badge
          className="absolute top-2 right-2"
          variant={ad.is_active ? 'success' : ad.status === 'sold' ? 'gray' : 'warning'}
        >
          {ad.is_active ? 'Ativo' : ad.status === 'sold' ? 'Vendido' : 'Pausado'}
        </Badge>

        {/* View Count */}
        <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
          <span>👁️</span>
          {ad.views}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg line-clamp-2">{ad.title}</h3>
        <p className="text-2xl font-bold text-blue-600 mt-1">R$ {ad.price.toFixed(2)}</p>
        <p className="text-gray-600 text-xs mt-1">
          Criado em {new Date(ad.created_at).toLocaleDateString('pt-BR')}
        </p>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={onEdit}
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
          >
            ✏️ Editar
          </button>
          <button
            onClick={onToggle}
            className="flex-1 px-3 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700 text-sm"
          >
            {ad.is_active ? '⏸️ Pausar' : '▶️ Ativar'}
          </button>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            ⋯
          </button>
        </div>

        {/* More Actions Menu */}
        {showMenu && (
          <div className="mt-2 bg-gray-50 rounded border border-gray-200 overflow-hidden">
            <button
              onClick={onViewAnalytics}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
            >
              📊 Analytics
            </button>
            <button
              onClick={() => {
                navigator.share?.({
                  title: ad.title,
                  url: `/olxique/items/${ad.id}`
                });
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm border-t"
            >
              🔗 Compartilhar
            </button>
            <button
              onClick={onDelete}
              className="block w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 text-sm border-t"
            >
              🗑️ Deletar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="bg-gray-200 rounded-lg h-72 animate-pulse" />
      ))}
    </div>
  );
}
```

**Testes**
- [ ] Anúncios carregam da API
- [ ] Filtros funcionam
- [ ] Botão editar navega corretamente
- [ ] Botão pausar/ativar funciona
- [ ] Confirmação antes de deletar
- [ ] Zero console errors

---

### F1.3 — Integrar Favorites.jsx
**Duração**: 1.5 dias  
**Prioridade**: 🔴 Crítica  
**Esforço**: 8h  

**Objetivo**
Mostrar produtos favoritados, permitir remover.

**Implementação**

```jsx
// src/components/Favorites.jsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function Favorites() {
  const queryClient = useQueryClient();

  const { data: favorites, isLoading, error } = useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const res = await fetch('/olxique/items/my/favorites', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Erro ao carregar favoritos');
      return res.json();
    }
  });

  const removeMutation = useMutation({
    mutationFn: async (itemId) => {
      const res = await fetch(`/olxique/items/${itemId}/favorite`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Erro ao remover');
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['favorites']);
    }
  });

  if (isLoading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error.message} />;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Favoritos ({favorites?.length || 0})</h1>

      {favorites?.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Nenhum favorito ancora</p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {favorites.map(item => (
            <div key={item.id} className="bg-white rounded shadow hover:shadow-lg transition relative group">
              <img
                src={item.images?.[0]}
                alt={item.title}
                className="w-full h-40 object-cover"
              />
              <button
                onClick={() => removeMutation.mutate(item.id)}
                className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition"
                title="Remover dos favoritos"
              >
                ✕
              </button>
              <div className="p-3">
                <h3 className="font-bold line-clamp-2">{item.title}</h3>
                <p className="text-lg font-bold text-blue-600">R$ {item.price.toFixed(2)}</p>
                <Link to={`/olxique/items/${item.id}`} className="text-blue-600 text-sm hover:underline mt-2 block">
                  Ver detalhes
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

### F1.4 — Criar/Atualizar UserSettings.jsx
**Duração**: 2 dias  
**Prioridade**: 🔴 Crítica  
**Esforço**: 10h  

**Objetivo**
Configurar perfil, alterar senha, gerenciar notificações.

**Implementação**

```jsx
// src/components/UserSettings.jsx
import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const profileSchema = z.object({
  nome_completo: z.string().min(2).max(100),
  bio: z.string().max(500).optional(),
  telefone: z.string().optional()
});

const passwordSchema = z.object({
  current_password: z.string().min(8),
  new_password: z.string()
    .min(8)
    .regex(/[A-Z]/, 'Deve conter maiúscula')
    .regex(/[0-9]/, 'Deve conter número')
    .regex(/[!@#$%^&*]/, 'Deve conter caractere especial'),
  confirm_password: z.string()
}).refine(d => d.new_password === d.confirm_password, {
  message: "As senhas não conferem",
  path: ["confirm_password"]
});

export function UserSettings() {
  const [activeTab, setActiveTab] = useState('perfil');
  const [photoPreview, setPhotoPreview] = useState(null);

  const { data: user } = useQuery({
    queryKey: ['user-profile'],
    queryFn: async () => {
      const res = await fetch('/api/users/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      return res.json();
    }
  });

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Configurações</h1>

      {/* Tabs */}
      <div className="flex gap-4 border-b mb-6">
        {['perfil', 'senha', 'notificacoes'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 px-4 border-b-2 transition ${
              activeTab === tab
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === 'perfil' && <ProfileTab user={user} />}

      {/* Password Tab */}
      {activeTab === 'senha' && user?.auth_provider === 'email' && <PasswordTab />}

      {/* Notifications Tab */}
      {activeTab === 'notificacoes' && <NotificationsTab />}
    </div>
  );
}

function ProfileTab({ user }) {
  const [photoPreview, setPhotoPreview] = useState(user?.foto_url);
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      nome_completo: user?.nome_completo,
      bio: user?.bio,
      telefone: user?.telefone
    }
  });

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      const formData = new FormData();
      formData.append('nome_completo', data.nome_completo);
      formData.append('bio', data.bio);
      
      if (data.foto) {
        formData.append('foto', data.foto[0]);
      }

      const res = await fetch('/api/users/me/update-profile', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (!res.ok) throw new Error('Erro ao atualizar');
      return res.json();
    }
  });

  return (
    <form onSubmit={handleSubmit(data => updateMutation.mutate(data))}>
      {/* Profile Photo */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Foto de Perfil</label>
        <div className="flex items-center gap-4">
          <img
            src={photoPreview || '/avatar-placeholder.png'}
            alt="Perfil"
            className="w-20 h-20 rounded-full object-cover"
          />
          <div>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setPhotoPreview(URL.createObjectURL(file));
                }
              }}
              className="block w-full text-sm text-gray-900 bg-white rounded border"
            />
            <p className="text-xs text-gray-600 mt-1">JPEG ou PNG, máx 5MB</p>
          </div>
        </div>
      </div>

      {/* Name */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Nome Completo</label>
        <input
          type="text"
          {...register('nome_completo')}
          className={`w-full px-4 py-2 border rounded ${errors.nome_completo ? 'border-red' : ''}`}
        />
        {errors.nome_completo && <p className="text-red-600 text-sm">{errors.nome_completo.message}</p>}
      </div>

      {/* Bio */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Sobre Você</label>
        <textarea
          {...register('bio')}
          rows={4}
          className="w-full px-4 py-2 border rounded"
          placeholder="Conte um pouco sobre você (máx 500 caracteres)"
        />
      </div>

      {/* Auth Info */}
      <div className="mb-6 p-4 bg-blue-50 rounded">
        <p className="text-sm">
          <strong>Método de autenticação:</strong> {user?.auth_provider === 'google' ? 'Google' : 'Email'}
        </p>
      </div>

      <button
        type="submit"
        disabled={updateMutation.isPending}
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {updateMutation.isPending ? 'Salvando...' : 'Salvar Alterações'}
      </button>
    </form>
  );
}

function PasswordTab() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(passwordSchema)
  });

  const changeMutation = useMutation({
    mutationFn: async (data) => {
      const res = await fetch('/api/users/me/change-password', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Erro ao alterar senha');
      return res.json();
    }
  });

  return (
    <form onSubmit={handleSubmit(data => changeMutation.mutate(data))}>
      {/* Current Password */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Senha Atual</label>
        <input
          type="password"
          {...register('current_password')}
          className="w-full px-4 py-2 border rounded"
        />
        {errors.current_password && <p className="text-red-600 text-sm">{errors.current_password.message}</p>}
      </div>

      {/* New Password */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Nova Senha</label>
        <input
          type="password"
          {...register('new_password')}
          className="w-full px-4 py-2 border rounded"
          placeholder="Mín 8 caracteres, 1 maiúscula, 1 número, 1 especial"
        />
        {errors.new_password && <p className="text-red-600 text-sm">{errors.new_password.message}</p>}
      </div>

      {/* Confirm Password */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-1">Confirmar Senha</label>
        <input
          type="password"
          {...register('confirm_password')}
          className="w-full px-4 py-2 border rounded"
        />
        {errors.confirm_password && <p className="text-red-600 text-sm">{errors.confirm_password.message}</p>}
      </div>

      <button
        type="submit"
        disabled={changeMutation.isPending}
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {changeMutation.isPending ? 'Alterando...' : 'Alterar Senha'}
      </button>
      {changeMutation.isSuccess && <p className="text-green-600 mt-2">✓ Senha alterada com sucesso</p>}
    </form>
  );
}

function NotificationsTab() {
  const [settings, setSettings] = useState({
    email_on_favorite: true,
    email_on_contact: true,
    email_on_offer: false,
    push_notifications: true
  });

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      // Endpoint futuro para salvar preferências
      return data;
    }
  });

  return (
    <div className="space-y-4">
      {Object.entries(settings).map(([key, value]) => (
        <div key={key} className="flex items-center justify-between p-4 border rounded">
          <label className="text-sm">
            {key.replace(/_/g, ' ').charAt(0).toUpperCase() + key.replace(/_/g, ' ').slice(1)}
          </label>
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => setSettings({ ...settings, [key]: e.target.checked })}
            className="w-5 h-5"
          />
        </div>
      ))}
      <button
        onClick={() => updateMutation.mutate(settings)}
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Salvar
      </button>
    </div>
  );
}
```

---

### F1.5 — Integração com React Query
**Duração**: 1.5 dias  
**Prioridade**: 🔴 Crítica  
**Esforço**: 8h  

**Objetivo**
Setup de cache automático, refetch, invalidação para todo o app.

**Implementação**

```jsx
// src/lib/queryClient.js
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 min
      gcTime: 30 * 60 * 1000, // 30 min (antigo cacheTime)
      retry: 2,
      refetchOnWindowFocus: false // evitar refetch ao mudar de aba
    },
    mutations: {
      retry: 1
    }
  }
});

// src/main.jsx
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        {/* ... */}
      </Router>
    </QueryClientProvider>
  );
}

// src/lib/api.js - Centralized API client
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3033/api'
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  res => res.data,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    throw error;
  }
);

export default api;

// src/hooks/useApi.js - Custom hook
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';

export function useFetch(key, url, options = {}) {
  return useQuery({
    queryKey: [key],
    queryFn: () => api.get(url),
    ...options
  });
}

export function usePost(url, options = {}) {
  return useMutation({
    mutationFn: (data) => api.post(url, data),
    ...options
  });
}

export function usePut(url, options = {}) {
  return useMutation({
    mutationFn: (data) => api.put(url, data),
    ...options
  });
}
```

---

## FASE 2: OLXIQUE - MELHORIAS (6 dias úteis)

### F2.1 — Busca Avançada
**Duração**: 2 dias  
**Prioridade**: 🟠 Alta  
**Esforço**: 10h  

**Objetivo**
Componente com filtros múltiplos, salvar buscas, histórico.

**Especificação**
- Campo de busca com sugestões em tempo real
- Filtros: categoria, condição, preço (min/max), ordenação
- Botão "Salvar busca"
- Histórico de últimas 10 buscas

**Implementação**
```jsx
// src/components/AdvancedSearch.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

export function AdvancedSearch() {
  const [filters, setFilters] = useState({
    q: '',
    category_id: '',
    condition: '',
    price_min: '',
    price_max: '',
    sort: 'recentes'
  });
  const [savedSearches, setSavedSearches] = useState(
    JSON.parse(localStorage.getItem('saved-searches') || '[]')
  );
  const [searchHistory, setSearchHistory] = useState(
    JSON.parse(localStorage.getItem('search-history') || '[]')
  );
  const navigate = useNavigate();

  // Fetch categories
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.get('/olxique/categories')
  });

  const handleSearch = () => {
    const params = new URLSearchParams(
      Object.entries(filters).reduce((acc, [k, v]) => {
        if (v) acc[k] = v;
        return acc;
      }, {})
    );

    // Add to history
    setSearchHistory(prev => [{
      ...filters,
      timestamp: new Date()
    }, ...prev].slice(0, 10));
    localStorage.setItem('search-history', JSON.stringify(searchHistory));

    navigate(`/search?${params}`);
  };

  const saveSearch = () => {
    const searchName = prompt('Nome da busca:');
    if (!searchName) return;

    setSavedSearches(prev => [...prev, {
      name: searchName,
      filters,
      timestamp: new Date()
    }]);
    localStorage.setItem('saved-searches', JSON.stringify(savedSearches));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Busca Avançada</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search Term */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">O que você procura?</label>
          <input
            type="text"
            value={filters.q}
            onChange={(e) => setFilters({ ...filters, q: e.target.value })}
            placeholder="Exemplo: iPhone 12"
            className="w-full px-4 py-2 border rounded"
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-1">Categoria</label>
          <select
            value={filters.category_id}
            onChange={(e) => setFilters({ ...filters, category_id: e.target.value })}
            className="w-full px-4 py-2 border rounded"
          >
            <option value="">Todas</option>
            {categories?.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* Condition */}
        <div>
          <label className="block text-sm font-medium mb-1">Condição</label>
          <select
            value={filters.condition}
            onChange={(e) => setFilters({ ...filters, condition: e.target.value })}
            className="w-full px-4 py-2 border rounded"
          >
            <option value="">Qualquer</option>
            <option value="novo">Novo</option>
            <option value="seminovo">Seminovo</option>
            <option value="usado">Usado</option>
          </select>
        </div>

        {/* Price Min */}
        <div>
          <label className="block text-sm font-medium mb-1">Preço Mínimo</label>
          <input
            type="number"
            value={filters.price_min}
            onChange={(e) => setFilters({ ...filters, price_min: e.target.value })}
            placeholder="R$ 0"
            className="w-full px-4 py-2 border rounded"
          />
        </div>

        {/* Price Max */}
        <div>
          <label className="block text-sm font-medium mb-1">Preço Máximo</label>
          <input
            type="number"
            value={filters.price_max}
            onChange={(e) => setFilters({ ...filters, price_max: e.target.value })}
            placeholder="R$ 999.999"
            className="w-full px-4 py-2 border rounded"
          />
        </div>

        {/* Sort */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Ordenar por</label>
          <select
            value={filters.sort}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
            className="w-full px-4 py-2 border rounded"
          >
            <option value="recentes">Mais Recentes</option>
            <option value="price_asc">Menor Preço</option>
            <option value="price_desc">Maior Preço</option>
            <option value="views">Mais Populares</option>
          </select>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">
        <button
          onClick={handleSearch}
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          🔍 Buscar
        </button>
        <button
          onClick={saveSearch}
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
        >
          ⭐ Salvar Busca
        </button>
      </div>

      {/* Saved Searches */}
      {savedSearches.length > 0 && (
        <div className="mt-6 pt-6 border-t">
          <h3 className="font-bold mb-2">Suas Buscas Salvas</h3>
          <div className="flex flex-wrap gap-2">
            {savedSearches.map((search, i) => (
              <button
                key={i}
                onClick={() => {
                  setFilters(search.filters);
                  handleSearch();
                }}
                className="px-3 py-1 bg-blue-100 text-blue-600 rounded text-sm hover:bg-blue-200"
              >
                {search.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Search History */}
      {searchHistory.length > 0 && (
        <div className="mt-4 pt-4 border-t">
          <h3 className="font-bold mb-2">Buscas Recentes</h3>
          <div className="flex flex-wrap gap-2">
            {searchHistory.map((search, i) => (
              <button
                key={i}
                onClick={() => {
                  setFilters(search);
                  handleSearch();
                }}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200"
              >
                {search.q || 'Sem termo'}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
```

---

### F2.2 — Dashboard de Vendas
**Duração**: 1.5 dias  
**Prioridade**: 🟠 Alta  
**Esforço**: 8h  

**Objetivo**
Página com gráficos de performance dos anúncios.

```jsx
// src/pages/SalesDashboard.jsx
import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Legend, Tooltip } from 'recharts';
import api from '../lib/api';

export function SalesDashboard() {
  const { data: salesData } = useQuery({
    queryKey: ['sales-analytics'],
    queryFn: () => api.get('/olxique/items/my/analytics')
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard de Vendas</h1>

      {/* Overview Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card title="Total de Visualizações" value={salesData?.total_views || 0} />
        <Card title="Anúncios Ativos" value={salesData?.active_count || 0} />
        <Card title="Taxa de Conversão" value={`${((salesData?.conversion_rate || 0) * 100).toFixed(1)}%`} />
        <Card title="Renda Estimada" value={`R$ ${(salesData?.estimated_revenue || 0).toFixed(2)}`} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        {/* Views Trend */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold mb-4">Visualizações (Últimos 30 dias)</h2>
          <LineChart width={400} height={300} data={salesData?.views_trend || []}>
            <CartesianGrid />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="views" stroke="#3b82f6" />
          </LineChart>
        </div>

        {/* Top Items */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold mb-4">Anúncios Mais Visualizados</h2>
          <BarChart width={400} height={300} data={salesData?.top_items || []}>
            <CartesianGrid />
            <XAxis dataKey="title" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="views" fill="#3b82f6" />
          </BarChart>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <p className="text-gray-600 text-sm">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}
```

---

### F2.3 — Sistema de Notificações (Frontend)
**Duração**: 1.5 dias  
**Prioridade**: 🟠 Alta  
**Esforço**: 8h  

**Objetivo**
Badge no header, dropdown com notificações, marcar como lida.

```jsx
// src/components/NotificationBell.jsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import api from '../lib/api';

export function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: notifications } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => api.get('/olxique/notifications?read=false&limit=10'),
    refetchInterval: 30 * 1000 // Poll a cada 30s
  });

  const markAsReadMutation = useMutation({
    mutationFn: (notificationId) => 
      api.put(`/olxique/notifications/${notificationId}/read`),
    onSuccess: () => {
      queryClient.invalidateQueries(['notifications']);
    }
  });

  const unreadCount = notifications?.length || 0;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
      >
        🔔
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50">
          <div className="p-4 border-b">
            <h3 className="font-bold">Notificações</h3>
          </div>

          {notifications?.length === 0 ? (
            <div className="p-4 text-center text-gray-600">
              Nenhuma notificação nova
            </div>
          ) : (
            <div className="max-h-96 overflow-y-auto">
              {notifications?.map(notif => (
                <div
                  key={notif.id}
                  className="p-4 border-b hover:bg-gray-50 transition cursor-pointer"
                  onClick={() => markAsReadMutation.mutate(notif.id)}
                >
                  <p className="font-medium text-sm">{notif.title}</p>
                  <p className="text-gray-600 text-xs mt-1">{notif.description}</p>
                  <p className="text-gray-400 text-xs mt-2">
                    {new Date(notif.created_at).toLocaleString('pt-BR')}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="p-4 border-t text-center">
            <a href="/notifications" className="text-blue-600 text-sm hover:underline">
              Ver todas
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
```

---

### F2.4 — Melhorias de Performance
**Duração**: 1.5 dias  
**Prioridade**: 🟠 Alta  
**Esforço**: 8h  

**Objetivo**
Skeleton loading, infinite scroll, otimizar re-renders.

```jsx
// src/components/InfiniteScroll.jsx
import { useInfiniteQuery } from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import api from '../lib/api';

export function OLXiqueHome() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading
  } = useInfiniteQuery({
    queryKey: ['olxique-items'],
    queryFn: ({ pageParam = 1 }) =>
      api.get(`/olxique/items?page=${pageParam}&limit=20`),
    getNextPageParam: (lastPage, _, lastPageParam) => 
      lastPage.has_next ? lastPageParam + 1 : undefined,
    staleTime: 5 * 60 * 1000
  });

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  return (
    <div className="grid grid-cols-4 gap-4">
      {data?.pages.map((page, i) => (
        <div key={i} className="contents">
          {page.items.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ))}

      {/* Loading ref */}
      <div ref={ref} className="col-span-4">
        {isFetchingNextPage && <LoadingSkeleton count={4} />}
      </div>
    </div>
  );
}

function LoadingSkeleton({ count = 4 }) {
  return (
    <>
      {[...Array(count)].map((_, i) => (
        <div key={i} className="bg-gray-200 rounded-lg h-72 animate-pulse" />
      ))}
    </>
  );
}
```

---

## FASE 3: FEATURES AVANÇADAS (10 dias úteis)

### F3.1 — Sistema de Chat
**Duração**: 2.5 dias  
**Prioridade**: 🟡 Média  
**Esforço**: 12h  

**Objetivo**
Chat em tempo real entre comprador e vendedor.

```jsx
// src/components/Chat.jsx
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, useRef, useEffect } from 'react';
import api from '../lib/api';

export function ChatPage() {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const messagesEndRef = useRef(null);
  const queryClient = useQueryClient();

  const { data: conversations } = useQuery({
    queryKey: ['conversations'],
    queryFn: () => api.get('/olxique/conversations'),
    refetchInterval: 10 * 1000
  });

  const { data: messages } = useQuery({
    queryKey: ['messages', selectedConversation?.id],
    queryFn: () => api.get(`/olxique/conversations/${selectedConversation?.id}/messages`),
    enabled: !!selectedConversation?.id,
    refetchInterval: 5 * 1000
  });

  const sendMutation = useMutation({
    mutationFn: (content) =>
      api.post(`/olxique/conversations/${selectedConversation?.id}/messages`, { content }),
    onSuccess: () => {
      queryClient.invalidateQueries(['messages', selectedConversation?.id]);
      // Form reset handled by parent
    }
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="h-screen flex">
      {/* Conversations List */}
      <div className="w-1/3 bg-white border-r overflow-y-auto">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold">Mensagens</h1>
        </div>
        {conversations?.map(conv => (
          <div
            key={conv.id}
            onClick={() => setSelectedConversation(conv)}
            className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
              selectedConversation?.id === conv.id ? 'bg-blue-50' : ''
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{conv.other_user?.nome_completo}</p>
                <p className="text-sm text-gray-600 truncate">{conv.last_message}</p>
              </div>
              {conv.unread_count > 0 && (
                <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-1">
                  {conv.unread_count}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Header */}
            <div className="p-4 border-b bg-white">
              <h2 className="font-bold">{selectedConversation.item?.title}</h2>
              <p className="text-sm text-gray-600">{selectedConversation.other_user?.nome_completo}</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages?.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.is_from_current_user ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.is_from_current_user
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-800 border'
                    }`}
                  >
                    <p>{msg.content}</p>
                    <p className="text-xs mt-1 opacity-70">
                      {new Date(msg.created_at).toLocaleTimeString('pt-BR')}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <ChatInput onSend={(content) => sendMutation.mutate(content)} />
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-600">
            Selecione uma conversa para começar
          </div>
        )}
      </div>
    </div>
  );
}

function ChatInput({ onSend }) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      onSend(message);
      setMessage('');
    }
  };

  return (
    <div className="p-4 bg-white border-t flex gap-2">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        placeholder="Digite sua mensagem..."
        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
      <button
        onClick={handleSend}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Enviar
      </button>
    </div>
  );
}
```

---

### F3.2 — Sistema de Avaliações
**Duração**: 1.5 dias  
**Prioridade**: 🟡 Média  
**Esforço**: 8h  

**Objetivo**
Mostrar ratings, formulário de avaliação.

```jsx
// src/components/ReviewSection.jsx
import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import api from '../lib/api';

export function ReviewSection({ itemId, sellerId }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const { data: reviews } = useQuery({
    queryKey: ['reviews', sellerId],
    queryFn: () => api.get(`/olxique/users/${sellerId}/reviews`)
  });

  const submitMutation = useMutation({
    mutationFn: () =>
      api.post(`/olxique/items/${itemId}/review`, {
        rating,
        comment
      }),
    onSuccess: () => {
      setRating(0);
      setComment('');
      alert('Avaliação enviada!');
    }
  });

  const avgRating = reviews?.average_rating || 0;
  const totalReviews = reviews?.total_reviews || 0;

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold mb-4">Avaliações do Vendedor</h3>
        <div className="flex items-center gap-4">
          <div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-2xl ${i < Math.round(avgRating) ? '⭐' : '☆'}`} />
              ))}
            </div>
            <p className="text-sm text-gray-600">{avgRating.toFixed(1)} de 5 ({totalReviews} avaliações)</p>
          </div>
        </div>
        
        {avgRating >= 4.5 && (
          <div className="mt-4 p-3 bg-green-100 text-green-700 rounded">
            ✓ Vendedor Confiável
          </div>
        )}
      </div>

      {/* Review Form */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold mb-4">Avaliar este Item</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Sua Avaliação</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="text-3xl cursor-pointer transition hover:scale-125"
                >
                  {star <= rating ? '⭐' : '☆'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Comentário (opcional)</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Compartilhe sua experiência..."
              rows={4}
              maxLength={500}
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          <button
            onClick={() => submitMutation.mutate()}
            disabled={rating === 0 || submitMutation.isPending}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {submitMutation.isPending ? 'Enviando...' : 'Enviar Avaliação'}
          </button>
        </div>
      </div>

      {/* Reviews List */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold mb-4">Avaliações Recentes</h3>
        <div className="space-y-4">
          {reviews?.reviews?.map(review => (
            <div key={review.id} className="pb-4 border-b">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium">{review.reviewer?.nome_completo}</p>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-lg ${i < review.rating ? '⭐' : '☆'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  {new Date(review.created_at).toLocaleDateString('pt-BR')}
                </p>
              </div>
              {review.comment && <p className="text-gray-700 mt-2">{review.comment}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

---

### F3.3 — Sistema de Ofertas
**Duração**: 1.5 dias  
**Prioridade**: 🟡 Média  
**Esforço**: 8h  

**Objetivo**
Fazer oferta, histórico de ofertas, aceitar/rejeitar.

```jsx
// src/components/OfferSection.jsx
import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import api from '../lib/api';

export function OfferSection({ itemId, isOwner }) {
  const [offerPrice, setOfferPrice] = useState('');

  const { data: offers } = useQuery({
    queryKey: ['offers', itemId],
    queryFn: () => api.get(`/olxique/items/${itemId}/offers`),
    enabled: isOwner
  });

  const submitMutation = useMutation({
    mutationFn: () =>
      api.post(`/olxique/items/${itemId}/offer`, {
        offered_price: parseFloat(offerPrice)
      }),
    onSuccess: () => {
      setOfferPrice('');
      alert('Oferta enviada!');
    }
  });

  const acceptMutation = useMutation({
    mutationFn: (offerId) =>
      api.put(`/olxique/offers/${offerId}/accept`),
    onSuccess: () => {
      alert('Oferta aceita!');
    }
  });

  return (
    <>
      {/* Make Offer (for buyers) */}
      {!isOwner && (
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h3 className="text-lg font-bold mb-4">Fazer uma Oferta</h3>
          <div className="flex gap-2">
            <input
              type="number"
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              placeholder="Seu preço..."
              className="flex-1 px-4 py-2 border rounded"
            />
            <button
              onClick={() => submitMutation.mutate()}
              disabled={!offerPrice || submitMutation.isPending}
              className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
            >
              {submitMutation.isPending ? 'Enviando...' : 'Fazer Oferta'}
            </button>
          </div>
        </div>
      )}

      {/* Offers List (for sellers) */}
      {isOwner && offers && offers.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold mb-4">Ofertas Recebidas</h3>
          <div className="space-y-3">
            {offers.map(offer => (
              <div key={offer.id} className="flex justify-between items-center p-3 border rounded">
                <div>
                  <p className="font-medium">{offer.buyer?.nome_completo}</p>
                  <p className="text-lg font-bold text-green-600">R$ {offer.offered_price.toFixed(2)}</p>
                  <p className="text-xs text-gray-600">
                    {new Date(offer.created_at).toLocaleString('pt-BR')}
                  </p>
                </div>
                {offer.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => acceptMutation.mutate(offer.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                    >
                      Aceitar
                    </button>
                    <button
                      className="px-4 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                    >
                      Rejeitar
                    </button>
                  </div>
                )}
                {offer.status !== 'pending' && (
                  <span className="px-3 py-1 text-sm bg-gray-100 rounded">
                    {offer.status === 'accepted' ? '✓ Aceita' : '✕ Rejeitada'}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
```

---

### F3.4 — Compartilhamento de Anúncios
**Duração**: 1 dia  
**Prioridade**: 🟡 Média  
**Esforço**: 5h  

**Objetivo**
Compartilhar em WhatsApp, Facebook, QR Code.

```jsx
// src/components/ShareButtons.jsx
import { useState } from 'react';
import QRCode from 'qrcode.react';

export function ShareButtons({ itemId, title, price }) {
  const [showQR, setShowQR] = useState(false);
  const itemUrl = `${window.location.origin}/olxique/items/${itemId}`;
  const message = `Olha esse produto: ${title} - R$ ${price.toFixed(2)} - ${itemUrl}`;

  const shareLinks = [
    {
      name: 'WhatsApp',
      icon: '💬',
      url: `https://wa.me/?text=${encodeURIComponent(message)}`
    },
    {
      name: 'Facebook',
      icon: 'f',
      url: `https://www.facebook.com/sharer/sharer.php?u=${itemUrl}`
    },
    {
      name: 'Email',
      icon: '✉️',
      url: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(message)}`
    }
  ];

  return (
    <div className="flex gap-2">
      {shareLinks.map(link => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          title={link.name}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
        >
          {link.icon} {link.name}
        </a>
      ))}

      <button
        onClick={() => setShowQR(!showQR)}
        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
      >
        📱 QR Code
      </button>

      {showQR && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg">
            <QRCode value={itemUrl} size={200} />
            <p className="text-center mt-4 text-sm">{title}</p>
          </div>
        </div>
      )}
    </div>
  );
}
```

---

## FASE 4: TESTES (10 dias úteis)

### F4.1 — Testes Unitários (Vitest)
**Duração**: 5 dias  
**Prioridade**: 🔴 Crítica  
**Esforço**: 25h  

**Setup**
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom happy-dom
```

**Exemplo de Testes**
```jsx
// src/__tests__/components/UserDashboard.test.jsx
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { UserDashboard } from '../../components/UserDashboard';
import { vi } from 'vitest';

const mockQueryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } }
});

describe('UserDashboard', () => {
  it('shows loading skeleton while fetching', () => {
    // Mock lento
    vi.mocked(fetch).mockImplementationOnce(() => new Promise(() => {}));

    render(
      <QueryClientProvider client={mockQueryClient}>
        <UserDashboard />
      </QueryClientProvider>
    );

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('displays stats after loading', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      json: async () => ({
        total_ads: 15,
        active_ads: 12,
        total_views: 342,
        total_favorites: 28
      })
    });

    render(
      <QueryClientProvider client={mockQueryClient}>
        <UserDashboard />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('15')).toBeInTheDocument();
    });
  });

  it('shows error message on failure', async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new Error('Network error'));

    render(
      <QueryClientProvider client={mockQueryClient}>
        <UserDashboard />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText(/erro/i)).toBeInTheDocument();
    });
  });
});
```

---

### F4.2 — Testes de Integração
**Duração**: 3 dias  
**Prioridade**: 🔴 Crítica  
**Esforço**: 15h  

**Objetivo**
Testar fluxos completos (login → criar um anúncio).

```jsx
// src/__tests__/flows/CreateItemFlow.test.jsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { App } from '../../App';

describe('Create Item Flow', () => {
  it('creates item successfully from start to finish', async () => {
    // 1. Login
    render(<App initialRoute="/login" />);
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'user@test.com' }
    });
    fireEvent.change(screen.getByPlaceholderText('Senha'), {
      target: { value: 'Test123!@' }
    });
    fireEvent.click(screen.getByText('Entrar'));

    // 2. Navegar para criar anúncio
    await waitFor(() => {
      fireEvent.click(screen.getByText('+ Criar Anúncio'));
    });

    // 3. Preencher formulário
    fireEvent.change(screen.getByPlaceholderText('Título'), {
      target: { value: 'iPhone 12' }
    });
    fireEvent.change(screen.getByPlaceholderText('Preço'), {
      target: { value: '1500' }
    });

    fireEvent.click(screen.getByText('Publicar'));

    // 4. Validar sucesso
    await waitFor(() => {
      expect(screen.getByText('Anúncio criado com sucesso!')).toBeInTheDocument();
    });
  });
});
```

---

### F4.3 — Testes E2E (Playwright)
**Duração**: 2 dias  
**Prioridade**: 🔴 Crítica  
**Esforço**: 10h  

**Setup**
```bash
npm install -D @playwright/test
npx playwright install
```

**Exemplo**
```javascript
// tests/e2e/createItem.spec.ts
import { test, expect } from '@playwright/test';

test('create and view item', async ({ page }) => {
  // 1. Login
  await page.goto('/login');
  await page.fill('[name="email"]', 'user@test.com');
  await page.fill('[name="password"]', 'Test123!@');
  await page.click('text=Entrar');
  await page.waitForNavigation();

  // 2. Criar item
  await page.click('text=Criar Anúncio');
  await page.fill('[name="title"]', 'iPhone 12');
  await page.fill('[name="price"]', '1500');
  await page.selectOption('[name="category"]', 'eletronicos');
  await page.click('text=Publicar');

  // 3. Validar
  await expect(page).toHaveURL(/\/olxique\/items/);
  await expect(page.locator('text=iPhone 12')).toBeVisible();
});
```

---

## 📊 RESUMO DE HORAS

| Fase | Tarefa | Dev/Dias | Horas |
|------|--------|----------|-------|
| **1** | F1.1-F1.5 | 10 dias | 46h |
| **2** | F2.1-F2.4 | 6 dias | 34h |
| **3** | F3.1-F3.4 | 10 dias | 33h |
| **4** | F4.1-F4.3 | 10 dias | 50h |
| **TOTAL** | | **36 dias** | **163h** |

**Estimativa Realista**: 7-8 semanas com 1 dev dedicated

---

## ✅ CHECKLIST FINAL

- [ ] Todos os componentes implementados
- [ ] Integração com APIs 100%
- [ ] 60%+ testes
- [ ] Responsivo (mobile, tablet, desktop)
- [ ] LCP < 2.5s
- [ ] Zero console errors
- [ ] Acessibilidade WCAG 2.1 AA
- [ ] Documentação atualizada
- [ ] Code review aprovado
- [ ] Deploy em staging validado

