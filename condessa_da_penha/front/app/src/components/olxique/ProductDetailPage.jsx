// src/components/olxique/ProductDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Eye, Clock, Tag, Package, Share2, Flag, Loader2 } from 'lucide-react';
import ImageGallery from './components/ImageGallery';
import SellerInfo from './components/SellerInfo';
import { ENDPOINTS } from '../../utils/constants';
import AuthService from '../../services/authService';

const CATEGORIAS_MAP = {
  'eletronicos': { label: 'Eletrônicos', icon: '📱' },
  'moveis': { label: 'Móveis', icon: '🪑' },
  'casa_decoracao_utensilios': { label: 'Casa e Decoração', icon: '🏠' },
  'informatica': { label: 'Informática', icon: '💻' },
  'eletro': { label: 'Eletrodomésticos', icon: '🔌' },
  'esportes_fitness': { label: 'Esportes', icon: '⚽' },
  'moda_beleza': { label: 'Moda e Beleza', icon: '👕' },
  'artigos_infantis': { label: 'Infantil', icon: '👶' },
  'games': { label: 'Games', icon: '🎮' },
  'musica_hobbies': { label: 'Música', icon: '🎸' },
  'outros': { label: 'Outros', icon: '📦' },
};

const CONDICOES_MAP = {
  'novo': { label: 'Novo', color: 'text-green-600 bg-green-50 border-green-200' },
  'seminovo': { label: 'Seminovo', color: 'text-blue-600 bg-blue-50 border-blue-200' },
  'usado': { label: 'Usado', color: 'text-gray-600 bg-gray-50 border-gray-200' },
  'recondicionado': { label: 'Recondicionado', color: 'text-purple-600 bg-purple-50 border-purple-200' },
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [favLoading, setFavLoading] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const authHeader = AuthService.getAuthorizationHeader();
      const response = await fetch(ENDPOINTS.ITEM_DETAIL(id), {
        headers: authHeader ? { 'Authorization': authHeader } : {},
      });

      if (!response.ok) {
        throw new Error('Produto não encontrado');
      }

      const data = await response.json();
      setProduct(data);
      setIsFavorite(data.is_favorited || false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async () => {
    if (!AuthService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    const authHeader = AuthService.getAuthorizationHeader();
    if (!authHeader) {
      navigate('/login');
      return;
    }

    setFavLoading(true);
    try {
      const response = await fetch(ENDPOINTS.ITEM_FAVORITE(id), {
        method: 'POST',
        headers: {
          'Authorization': authHeader,
        },
      });

      if (!response.ok) throw new Error('Erro ao favoritar');

      const data = await response.json();
      setIsFavorite(data.is_favorited);
    } catch (err) {
      console.error('Erro ao favoritar:', err);
    } finally {
      setFavLoading(false);
    }
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: product?.title,
        text: `Confira este produto: ${product?.title}`,
        url: url,
      });
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copiado para a área de transferência!');
    }
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Hoje';
    if (diffDays === 1) return 'Ontem';
    if (diffDays < 7) return `${diffDays} dias atrás`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} semanas atrás`;
    return `${Math.floor(diffDays / 30)} meses atrás`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#FF5400]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-900 mb-2">😕 Ops!</p>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link 
            to="/OLXique"
            className="text-[#FF5400] hover:underline font-medium"
          >
            Voltar para a página inicial
          </Link>
        </div>
      </div>
    );
  }

  const category = CATEGORIAS_MAP[product?.category] || CATEGORIAS_MAP.outros;
  const condition = CONDICOES_MAP[product?.condition] || CONDICOES_MAP.usado;
  const allImages = product?.images?.map(img => img.image_path) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium hidden sm:inline">Voltar</span>
            </button>
            
            <Link to="/OLXique" className="flex items-center gap-2">
              <img src="/olxique/olxique-icon.png" alt="OLXique" className="h-8 w-8" />
              <span className="text-xl font-bold text-[#FF5400]">OLXique</span>
            </Link>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 text-gray-600 hover:text-[#FF5400] transition-colors"
                title="Compartilhar"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <button
                className="p-2 text-gray-600 hover:text-red-500 transition-colors"
                title="Denunciar"
              >
                <Flag className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coluna Esquerda - Imagens e Detalhes */}
          <div className="lg:col-span-2 space-y-6">
            {/* Galeria de Imagens */}
            <div className="bg-white rounded-lg p-4">
              <ImageGallery 
                images={allImages}
                mainImage={product?.image_path}
              />
            </div>

            {/* Informações do Produto */}
            <div className="bg-white rounded-lg p-6">
              {/* Breadcrumb e Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-sm text-gray-600">
                  {category.icon} {category.label}
                </span>
                <span className="text-gray-300">•</span>
                <span className={`px-3 py-1 text-sm font-medium border rounded-full ${condition.color}`}>
                  <Package className="w-4 h-4 inline mr-1" />
                  {condition.label}
                </span>
              </div>

              {/* Título e Preço */}
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product?.title}
              </h1>

              <div className="flex items-baseline gap-4 mb-6">
                <p className="text-4xl font-bold text-[#FF5400]">
                  R$ {product?.price?.toFixed(2).replace('.', ',')}
                </p>
              </div>

              {/* Botão Favoritar */}
              <button
                onClick={handleFavorite}
                disabled={favLoading}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all
                  ${isFavorite
                    ? 'bg-red-50 text-red-600 border-2 border-red-600'
                    : 'bg-gray-100 text-gray-700 border-2 border-gray-300 hover:border-red-600 hover:text-red-600'
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                {isFavorite ? 'Favoritado' : 'Favoritar'}
              </button>

              {/* Metadados */}
              <div className="flex flex-wrap items-center gap-4 mt-6 pt-6 border-t border-gray-200 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Publicado {formatTimeAgo(product?.created_at)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  <span>{product?.views_count || 0} visualizações</span>
                </div>
              </div>
            </div>

            {/* Descrição */}
            <div className="bg-white rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Descrição
              </h2>
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                {product?.description}
              </p>
            </div>
          </div>

          {/* Coluna Direita - Info do Vendedor */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <SellerInfo
                seller={product?.owner}
                contact={{
                  whatsapp: product?.contact_whatsapp,
                  internal_chat: product?.contact_internal,
                }}
                onContact={(type) => {
                  if (type === 'chat') {
                    console.log('Abrir chat interno');
                    // TODO: Implementar chat interno
                  }
                }}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

