/**
 * UserArea - Área do usuário protegida
 * Container principal com sidebar e header
 */

import React, { useState, lazy, Suspense } from 'react';
import { LogOut, User, Package, Heart, Settings, Home, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../../services/authService';
import { toast } from 'react-hot-toast';

// Lazy load dos componentes
const UserDashboard = lazy(() => import('./UserDashboard'));
const MyAds = lazy(() => import('./MyAds'));
const Favorites = lazy(() => import('./Favorites'));
const UserSettings = lazy(() => import('./UserSettings'));

export default function UserArea() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const userEmail = AuthService.getUserEmail();

  const handleLogout = () => {
    AuthService.logout();
    toast.success('Logout realizado com sucesso!');
    navigate('/');
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, component: UserDashboard },
    { id: 'my-ads', label: 'Meus Anúncios', icon: Package, component: MyAds },
    { id: 'favorites', label: 'Favoritos', icon: Heart, component: Favorites },
    { id: 'settings', label: 'Configurações', icon: Settings, component: UserSettings },
  ];

  const renderSection = () => {
    const menuItem = menuItems.find(item => item.id === activeSection);
    if (!menuItem) return <UserDashboard />;
    
    const Component = menuItem.component;
    return <Component />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo e Menu Mobile */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              
              <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <img 
                  src="/image/condessa_2.png" 
                  alt="Condessa Da Penha" 
                  className="h-8 w-8"
                />
                <span className="text-lg font-bold text-gray-900">Condessa Da Penha</span>
              </Link>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
                <User className="w-4 h-4" />
                <span>{userEmail || 'Usuário'}</span>
              </div>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`
            fixed md:static inset-y-0 left-0 z-40
            w-64 bg-white border-r border-gray-200
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            pt-16 md:pt-0
          `}
        >
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-colors text-left
                    ${isActive 
                      ? 'bg-[#0054a6] text-white' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Overlay para mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 md:ml-64 p-6">
          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0054a6]"></div>
              </div>
            }
          >
            {renderSection()}
          </Suspense>
        </main>
      </div>
    </div>
  );
}
