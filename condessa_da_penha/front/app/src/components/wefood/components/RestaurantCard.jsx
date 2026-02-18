// src/components/wefood/components/RestaurantCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, DollarSign, Star } from 'lucide-react';

export default function RestaurantCard({ restaurant }) {
  const formatDeliveryFee = (fee) => {
    return fee === 0 ? 'Grátis' : `R$ ${fee.toFixed(2)}`;
  };

  return (
    <Link
      to={`/WeFood/restaurant/${restaurant.id}`}
      className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 group"
    >
      {/* Imagem */}
      <div className="relative h-40 bg-gray-100 overflow-hidden">
        <img
          src={restaurant.image || '/placeholder-restaurant.jpg'}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* Badge Fechado */}
        {!restaurant.is_open && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="px-4 py-2 bg-red-500 text-white font-bold rounded-lg">
              FECHADO
            </span>
          </div>
        )}

        {/* Rating */}
        <div className="absolute top-2 right-2 px-2 py-1 bg-white rounded-full flex items-center gap-1 shadow-md">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-sm">{restaurant.rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-[#EA1D2C] transition-colors">
          {restaurant.name}
        </h3>

        {/* Categorias */}
        {restaurant.categories && restaurant.categories.length > 0 && (
          <p className="text-sm text-gray-600 mb-3">
            {restaurant.categories.map(c => c.icon).join(' ')} {restaurant.categories.map(c => c.name).join(', ')}
          </p>
        )}

        {/* Info */}
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{restaurant.delivery_time}</span>
          </div>
          
          <div className="flex items-center gap-1 font-semibold text-[#EA1D2C]">
            <DollarSign className="w-4 h-4" />
            <span>{formatDeliveryFee(restaurant.delivery_fee)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

