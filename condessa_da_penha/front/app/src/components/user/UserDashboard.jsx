/**
 * UserDashboard - Dashboard principal da área do usuário
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Heart, Plus, TrendingUp } from 'lucide-react';
import AuthService from '../../services/authService';

export default function UserDashboard() {
  const userEmail = AuthService.getUserEmail();

  // Dados mockados - substituir por dados reais da API
  const stats = {
    totalAds: 0,
    activeAds: 0,
    favorites: 0,
    views: 0,
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Bem-vindo, {userEmail?.split('@')[0] || 'Usuário'}!
        </h1>
        <p className="text-gray-600">
          Gerencie seus anúncios, favoritos e configurações da sua conta.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total de Anúncios</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalAds}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Anúncios Ativos</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeAds}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Favoritos</p>
              <p className="text-2xl font-bold text-gray-900">{stats.favorites}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <Heart className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Visualizações</p>
              <p className="text-2xl font-bold text-gray-900">{stats.views}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Ações Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/OLXique/novo"
            className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#0054a6] hover:bg-[#0054a6]/5 transition-colors group"
          >
            <div className="p-2 bg-[#0054a6] rounded-lg group-hover:bg-[#003e7e] transition-colors">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Criar Anúncio</p>
              <p className="text-sm text-gray-600">Anuncie um produto</p>
            </div>
          </Link>

          <Link
            to="/OLXique/meus-anuncios"
            className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#0054a6] hover:bg-[#0054a6]/5 transition-colors group"
          >
            <div className="p-2 bg-[#0054a6] rounded-lg group-hover:bg-[#003e7e] transition-colors">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Meus Anúncios</p>
              <p className="text-sm text-gray-600">Gerencie seus anúncios</p>
            </div>
          </Link>

          <Link
            to="/OLXique/favoritos"
            className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#0054a6] hover:bg-[#0054a6]/5 transition-colors group"
          >
            <div className="p-2 bg-[#0054a6] rounded-lg group-hover:bg-[#003e7e] transition-colors">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Favoritos</p>
              <p className="text-sm text-gray-600">Veja seus favoritos</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
