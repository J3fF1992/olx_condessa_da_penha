// src/components/olxique/MyAdsPage.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Plus, Eye, Edit2, Pause, Play, Trash2, 
  Loader2, Package, Clock, DollarSign 
} from 'lucide-react';
import { ENDPOINTS, API_URLS } from '../../utils/constants';
import AuthService from '../../services/authService';
import { useOLXiqueRefresh } from '../../contexts/OLXiqueRefreshContext';

export default function MyAdsPage() {
  const navigate = useNavigate();
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, active, paused
  const [actionLoading, setActionLoading] = useState({});
  const { triggerRefresh } = useOLXiqueRefresh();

  useEffect(() => {
    fetchMyAds();
  }, [filter]);

  const fetchMyAds = async () => {
    try {
      setLoading(true);
      if (!AuthService.isAuthenticated()) {
        navigate('/login');
        return;
      }

      const authHeader = AuthService.getAuthorizationHeader();
      const statusParam = filter === 'all' ? '' : `?status_filter=${filter}`;
      const response = await fetch(`${ENDPOINTS.MY_ITEMS}${statusParam}`, {
        headers: {
          'Authorization': authHeader,
        },
      });

      if (!response.ok) throw new Error('Erro ao buscar anúncios');

      const data = await response.json();
      setAds(data);
    } catch (err) {
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePauseToggle = async (adId, currentStatus) => {
    setActionLoading(prev => ({ ...prev, [adId]: 'pause' }));
    try {
      const authHeader = AuthService.getAuthorizationHeader();
      const response = await fetch(`${ENDPOINTS.ITEM_PAUSE(adId)}?is_active=${!currentStatus}`, {
        method: 'PUT',
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Erro ao alterar status');

      // Atualizar lista local
      fetchMyAds();
      
      // Disparar atualização na home
      triggerRefresh();
    } catch (err) {
      console.error('Erro:', err);
      alert('Erro ao alterar status do anúncio');
    } finally {
      setActionLoading(prev => ({ ...prev, [adId]: null }));
    }
  };

  const handleDelete = async (adId) => {
    if (!confirm('Tem certeza que deseja excluir este anúncio?')) return;

    setActionLoading(prev => ({ ...prev, [adId]: 'delete' }));
    try {
      const authHeader = AuthService.getAuthorizationHeader();
      if (!authHeader) {
        navigate('/login');
        return;
      }

      const response = await fetch(ENDPOINTS.ITEM_DETAIL(adId), {
        method: 'DELETE',
        headers: {
          'Authorization': authHeader,
        },
      });

      if (!response.ok) throw new Error('Erro ao excluir anúncio');

      // Remover da lista local
      setAds(prev => prev.filter(ad => ad.id !== adId));
      
      // Disparar atualização na home
      triggerRefresh();
    } catch (err) {
      console.error('Erro:', err);
      alert('Erro ao excluir anúncio');
    } finally {
      setActionLoading(prev => ({ ...prev, [adId]: null }));
    }
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Hoje';
    if (diffDays === 1) return 'Ontem';
    if (diffDays < 7) return `${diffDays} dias`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} sem`;
    return `${Math.floor(diffDays / 30)} meses`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/OLXique')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </button>
            
            <h1 className="text-xl font-bold text-gray-900">Meus Anúncios</h1>

            <Link
              to="/OLXique/novo"
              className="flex items-center gap-2 px-4 py-2 bg-[#FF5400] text-white font-medium rounded-lg hover:bg-[#E04900] transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">Novo</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Filtros */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { value: 'all', label: 'Todos', icon: Package },
            { value: 'active', label: 'Ativos', icon: Play },
            { value: 'paused', label: 'Pausados', icon: Pause },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap
                ${filter === tab.value
                  ? 'bg-[#FF5400] text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }
              `}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#FF5400]" />
          </div>
        ) : ads.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-lg p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {filter === 'all' 
                ? 'Nenhum anúncio ainda' 
                : filter === 'active'
                ? 'Nenhum anúncio ativo'
                : 'Nenhum anúncio pausado'
              }
            </h3>
            <p className="text-gray-600 mb-6">
              Crie seu primeiro anúncio e comece a vender!
            </p>
            <Link
              to="/OLXique/novo"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF5400] text-white font-medium rounded-lg hover:bg-[#E04900] transition-colors"
            >
              <Plus className="w-5 h-5" />
              Criar Anúncio
            </Link>
          </div>
        ) : (
          /* Lista de Anúncios */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ads.map((ad) => (
              <div
                key={ad.id}
                className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
              >
                {/* Imagem */}
                <div className="relative aspect-square bg-gray-100">
                  <img
                    src={ad.image_path}
                    alt={ad.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Status Badge */}
                  <div className="absolute top-2 left-2">
                    <span className={`
                      px-3 py-1 rounded-full text-xs font-medium
                      ${ad.is_active
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                      }
                    `}>
                      {ad.is_active ? '● Ativo' : '● Pausado'}
                    </span>
                  </div>

                  {/* Views Badge */}
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 text-white text-xs rounded-full flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {ad.views_count || 0}
                  </div>
                </div>

                {/* Conteúdo */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                    {ad.title}
                  </h3>
                  
                  <p className="text-2xl font-bold text-[#FF5400] mb-2">
                    R$ {ad.price?.toFixed(2).replace('.', ',')}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                    <Clock className="w-3 h-3" />
                    <span>{formatTimeAgo(ad.created_at)}</span>
                  </div>

                  {/* Ações */}
                  <div className="grid grid-cols-3 gap-2">
                    <Link
                      to={`/OLXique/produto/${ad.id}`}
                      className="flex items-center justify-center gap-1 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                      title="Ver anúncio"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => handlePauseToggle(ad.id, ad.is_active)}
                      disabled={actionLoading[ad.id] === 'pause'}
                      className="flex items-center justify-center gap-1 px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors disabled:opacity-50"
                      title={ad.is_active ? 'Pausar' : 'Ativar'}
                    >
                      {actionLoading[ad.id] === 'pause' ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : ad.is_active ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </button>

                    <button
                      onClick={() => handleDelete(ad.id)}
                      disabled={actionLoading[ad.id] === 'delete'}
                      className="flex items-center justify-center gap-1 px-3 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors disabled:opacity-50"
                      title="Excluir"
                    >
                      {actionLoading[ad.id] === 'delete' ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Box */}
        {ads.length > 0 && (
          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              💡 <strong>Dica:</strong> Anúncios ativos aparecem nas buscas. 
              Pause temporariamente se o produto não estiver disponível no momento.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

