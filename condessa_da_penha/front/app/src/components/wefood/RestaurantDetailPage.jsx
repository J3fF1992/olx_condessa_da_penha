// src/components/wefood/RestaurantDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, DollarSign, ShoppingBag } from 'lucide-react';
import MenuSection from './components/MenuSection';
import CartSidebar from './components/CartSidebar';
import { useCart } from '../../contexts/CartContext';
import { API_URLS } from '../../utils/constants';

export default function RestaurantDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCart, setShowCart] = useState(false);
  const { getItemCount } = useCart();

  useEffect(() => {
    Promise.all([fetchRestaurant(), fetchMenu()]);
  }, [id]);

  const fetchRestaurant = async () => {
    try {
      const response = await fetch(`${API_URLS.WEFOOD}/wefood/restaurants/${id}`);
      const data = await response.json();
      setRestaurant(data);
    } catch (error) {
      console.error('Erro:', error);
    }
  };

  const fetchMenu = async () => {
    try {
      const response = await fetch(`${API_URLS.WEFOOD}/wefood/restaurants/${id}/menu`);
      const data = await response.json();
      setMenu(data);
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  if (!restaurant) return <div className="min-h-screen flex items-center justify-center">Restaurante não encontrado</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600">
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
          <button onClick={() => setShowCart(true)} className="relative p-2 bg-[#EA1D2C] text-white rounded-full">
            <ShoppingBag className="w-6 h-6" />
            {getItemCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-400 text-[#EA1D2C] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {getItemCount()}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Banner */}
      <div className="bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <img src={restaurant.banner || restaurant.image} alt={restaurant.name} className="w-full h-48 object-cover opacity-80" />
        </div>
      </div>

      {/* Restaurant Info */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{restaurant.name}</h1>
          {restaurant.description && <p className="text-gray-600 mb-4">{restaurant.description}</p>}
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /><span className="font-semibold">{restaurant.rating}</span></div>
            <div className="flex items-center gap-1"><Clock className="w-4 h-4 text-gray-500" /><span>{restaurant.delivery_time}</span></div>
            <div className="flex items-center gap-1"><DollarSign className="w-4 h-4 text-gray-500" /><span>{restaurant.delivery_fee === 0 ? 'Entrega Grátis' : `R$ ${restaurant.delivery_fee.toFixed(2)}`}</span></div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {menu?.sections?.map((section) => (
          <MenuSection key={section.name} section={section} restaurant={restaurant} />
        ))}
      </main>

      <CartSidebar isOpen={showCart} onClose={() => setShowCart(false)} />
    </div>
  );
}

