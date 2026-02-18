// src/components/olxique/FavoritesPage.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Loader2, ShoppingBag, Trash2 } from 'lucide-react';
import { ENDPOINTS } from '../../utils/constants';
import AuthService from '../../services/authService';

export default function FavoritesPage() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState({});

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      if (!AuthService.isAuthenticated()) {
        navigate('/login');
        return;
      }

      const authHeader = AuthService.getAuthorizationHeader();
      const response = await fetch(ENDPOINTS.MY_FAVORITES, {
        headers: {
          'Authorization': authHeader,
        },
      });

      if (!response.ok) throw new Error('Erro ao buscar favoritos');

      const data = await response.json();
      setFavorites(data);
    } catch (err) {
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (itemId) => {
    setRemoving(prev => ({ ...prev, [itemId]: true }));
    try {
      const authHeader = AuthService.getAuthorizationHeader();
      const response = await fetch(ENDPOINTS.ITEM_FAVORITE(itemId), {
        method: 'POST',
        headers: {
          'Authorization': authHeader,
        },
      });

      if (!response.ok) throw new Error('Erro ao remover favorito');

      // Remover da lista
      setFavorites(prev => prev.filter(item => item.id !== itemId));
    } catch (err) {
      console.error('Erro:', err);
      alert('Erro ao remover favorito');
    } finally {
      setRemoving(prev => ({ ...prev, [itemId]: false }));
    }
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
            
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 fill-[#FF5400] text-[#FF5400]" />
              <h1 className="text-xl font-bold text-gray-900">Meus Favoritos</h1>
            </div>

            <div className="w-20"></div> {/* Spacer */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#FF5400]" />
          </div>
        ) : favorites.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-lg p-12 text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-10 h-10 text-red-500" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              Nenhum favorito ainda
            </h3>
            <p className="text-gray-600 mb-6">
              Adicione produtos aos favoritos para acessá-los rapidamente depois
            </p>
            <Link
              to="/OLXique"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF5400] text-white font-medium rounded-lg hover:bg-[#E04900] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              Explorar Anúncios
            </Link>
          </div>
        ) : (
          <>
            {/* Header da Lista */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">
                {favorites.length} {favorites.length === 1 ? 'produto' : 'produtos'}
              </p>
            </div>

            {/* Grid de Favoritos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favorites.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-all group"
                >
                  {/* Imagem */}
                  <Link to={`/OLXique/produto/${item.id}`} className="block relative">
                    <div className="aspect-square bg-gray-100">
                      <img
                        src={item.image_path}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </Link>

                  {/* Conteúdo */}
                  <div className="p-4">
                    <Link to={`/OLXique/produto/${item.id}`}>
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-[#FF5400] transition-colors">
                        {item.title}
                      </h3>
                    </Link>
                    
                    <p className="text-2xl font-bold text-[#FF5400] mb-4">
                      R$ {item.price?.toFixed(2).replace('.', ',')}
                    </p>

                    {/* Botão Remover */}
                    <button
                      onClick={() => handleRemoveFavorite(item.id)}
                      disabled={removing[item.id]}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {removing[item.id] ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <Trash2 className="w-4 h-4" />
                          Remover
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Info Box */}
            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                💡 <strong>Dica:</strong> Adicione produtos aos favoritos clicando no ícone 
                de coração para acessá-los rapidamente mais tarde.
              </p>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

