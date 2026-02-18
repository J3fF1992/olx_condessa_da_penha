import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';
import { ENDPOINTS, STORAGE_KEYS } from '../../../utils/constants';
import AuthService from '../../../services/authService';

export default function ProductCard({ item, onFavoriteChange }) {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(item.is_favorited || false);
  const [favLoading, setFavLoading] = useState(false);

  const handleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();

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
      const response = await fetch(ENDPOINTS.ITEM_FAVORITE(item.id), {
        method: 'POST',
        headers: {
          'Authorization': authHeader,
        },
      });

      if (!response.ok) throw new Error('Erro ao favoritar');

      const data = await response.json();
      setIsFavorite(data.is_favorited);
      
      // Callback opcional para atualizar a lista
      if (onFavoriteChange) {
        onFavoriteChange(item.id, data.is_favorited);
      }
    } catch (err) {
      console.error('Erro ao favoritar:', err);
    } finally {
      setFavLoading(false);
    }
  };

  // Formatar preço
  const formatPrice = (price) => {
    if (typeof price === 'number') {
      return `R$ ${price.toFixed(2).replace('.', ',')}`;
    }
    return price || 'R$ 0,00';
  };

  return (
    <Link
      to={`/OLXique/produto/${item.id}`}
      className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-[#FF5400] hover:shadow-md transition-all duration-200 block group"
    >
      <div className="relative aspect-square bg-gray-100">
        <img 
          src={item.image_path || item.image || '/image/olx-items/placeholder.jpg'} 
          alt={item.title || item.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" 
          onError={(e) => {
            e.target.src = '/image/olx-items/placeholder.jpg';
          }}
        />
        
        {/* Botão Favoritar */}
        <button 
          onClick={handleFavorite}
          disabled={favLoading}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-white/95 shadow-sm hover:bg-white transition-colors disabled:opacity-50 z-10"
          title={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          <Heart 
            className={`w-4 h-4 transition-colors ${
              isFavorite 
                ? 'fill-red-500 text-red-500' 
                : 'text-gray-400 hover:text-red-500'
            }`}
          />
        </button>
      </div>
      
      <div className="p-3">
        <h3 className="font-medium text-sm text-gray-900 line-clamp-2 mb-2 min-h-[2.5rem] group-hover:text-[#FF5400] transition-colors">
          {item.title || item.name}
        </h3>
        
        <p className="text-lg font-bold text-[#FF5400] mb-1.5">
          {formatPrice(item.price)}
        </p>

        {/* Localização (se disponível) */}
        {item.location && (
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{item.location}</span>
          </div>
        )}
      </div>
    </Link>
  );
}