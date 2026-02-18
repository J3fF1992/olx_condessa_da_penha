// src/components/olxique/OLXiqueHomePage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, RefreshCw } from 'lucide-react';
import AdCard from './components/AdCard';
import SideMenu from './components/SideMenu';
import HeroSection from './components/HeroSection';
import ProductSection from './components/ProductSection';
import CategoriesSection from './components/CategoriesSection';
import { useOLXiqueItems, useOLXiqueItemsByCategory, useRecentItems } from '../../hooks/useOLXiqueItems';
import { useOLXiqueRefresh } from '../../contexts/OLXiqueRefreshContext';


export default function OLXiqueHomePage() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [filters, setFilters] = React.useState({});
  const [search, setSearch] = React.useState('');
  const [lastRefresh, setLastRefresh] = React.useState(Date.now());
  const isLoggedIn = React.useMemo(() => !!localStorage.getItem('access_token'), []);
  const { refreshKey, triggerRefresh } = useOLXiqueRefresh();

  // Buscar todos os anúncios - backend já faz filtros e busca
  const { items: allItems, loading: allLoading, refresh: refreshAll } = useOLXiqueItems({
    category: filters.category,
    condition: filters.condition,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    search: search.trim() || undefined,
    sortBy: filters.sortBy || 'recent',
    silent: true,
  });

  // Buscar anúncios por categoria para seções específicas
  const { items: electronicsItems, loading: electronicsLoading, refresh: refreshElectronics } = useOLXiqueItemsByCategory('eletronicos', 5);
  const { items: appliancesItems, loading: appliancesLoading, refresh: refreshAppliances } = useOLXiqueItemsByCategory('eletro', 5);
  const { items: furnitureItems, loading: furnitureLoading, refresh: refreshFurniture } = useOLXiqueItemsByCategory('moveis', 5);
  
  // Anúncios recentes
  const { items: recentItems, loading: recentLoading, refresh: refreshRecent } = useRecentItems(10);

  // Atualizar todos os dados
  const handleRefresh = React.useCallback(() => {
    refreshAll();
    refreshElectronics();
    refreshAppliances();
    refreshFurniture();
    refreshRecent();
    setLastRefresh(Date.now());
  }, [refreshAll, refreshElectronics, refreshAppliances, refreshFurniture, refreshRecent]);

  // Escutar eventos de atualização de outros componentes
  React.useEffect(() => {
    const handleRefreshEvent = () => {
      handleRefresh();
    };

    window.addEventListener('olxique:refresh', handleRefreshEvent);
    return () => window.removeEventListener('olxique:refresh', handleRefreshEvent);
  }, [handleRefresh]);

  // Atualizar quando o refreshKey mudar (disparado por outros componentes)
  React.useEffect(() => {
    if (refreshKey > 0) {
      handleRefresh();
    }
  }, [refreshKey, handleRefresh]);

  // Atualização automática a cada 30 segundos (apenas se a página estiver visível)
  React.useEffect(() => {
    const interval = setInterval(() => {
      // Verificar se a página está visível
      if (!document.hidden) {
        handleRefresh();
      }
    }, 30000); // 30 segundos

    return () => clearInterval(interval);
  }, [handleRefresh]);

  // Atualizar quando voltar para a página
  React.useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        handleRefresh();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [handleRefresh]);

  // Backend já retorna dados filtrados e ordenados
  // Front apenas usa os dados recebidos (sem filtros locais)
  const filteredItems = allItems;

  return (
    <div className="bg-gray-50 min-h-screen">
      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onFilterChange={(f) => setFilters(f)}
      />
      {isMenuOpen && <div className="fixed inset-0 bg-black opacity-40 z-40" onClick={() => setIsMenuOpen(false)} />}

      {/* Header estilo OLX */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between gap-4 py-4">
            {/* Logo à esquerda */}
            <Link to="/OLXique" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <img 
                src="/olxique/olxique-icon.png" 
                alt="OLXique" 
                className="h-10 w-10"
              />
              <span className="text-2xl font-bold text-[#FF5400] hidden sm:block">OLXique</span>
            </Link>

            {/* Barra de busca centralizada (estilo OLX) */}
            <div className="flex-1 max-w-2xl mx-4">
              <div className="relative">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  type="text"
                  placeholder="Buscar produtos, marcas e muito mais..."
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#FF5400] text-base"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>

            {/* Botões de ação à direita */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsMenuOpen(true)}
                className="hidden md:flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-[#FF5400] transition-colors"
              >
                <Menu className="w-5 h-5" />
                <span className="text-sm font-medium">Categorias</span>
              </button>
              
              <button
                onClick={handleRefresh}
                className="p-2 text-gray-700 hover:text-[#FF5400] transition-colors"
                title="Atualizar anúncios"
                aria-label="Atualizar anúncios"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              
              {isLoggedIn ? (
                <Link 
                  to="/user"
                  className="px-4 py-2 text-gray-700 hover:text-[#FF5400] transition-colors text-sm font-medium hidden sm:block"
                >
                  Minha Conta
                </Link>
              ) : (
                <Link 
                  to="/login"
                  className="px-4 py-2 text-gray-700 hover:text-[#FF5400] transition-colors text-sm font-medium hidden sm:block"
                >
                  Entrar
                </Link>
              )}
              
              <Link 
                to="/OLXique/novo"
                className="px-6 py-2.5 bg-[#FF5400] text-white rounded-lg hover:bg-[#E64A00] transition-colors font-semibold text-sm whitespace-nowrap shadow-sm"
              >
                Anunciar grátis
              </Link>
            </div>
          </div>
        </div>
      </header>
      
      <main className="bg-white">
        {/* Seção de Categorias (estilo OLX) */}
        <CategoriesSection />

        {/* Seções de produtos organizadas */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Seção de busca/filtros aplicados */}
          {(search.trim() || Object.keys(filters).length > 0) && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">
                  {filteredItems.length} anúncio{filteredItems.length !== 1 ? 's' : ''} encontrado{filteredItems.length !== 1 ? 's' : ''}
                </h2>
                <button
                  onClick={() => {
                    setSearch('');
                    setFilters({});
                  }}
                  className="text-sm text-[#FF5400] hover:underline"
                >
                  Limpar filtros
                </button>
              </div>
              <ProductSection 
                title="" 
                items={filteredItems} 
              />
            </div>
          )}

          {/* Seções por categoria (apenas se não houver busca/filtros) */}
          {!search.trim() && Object.keys(filters).length === 0 && (
            <>
              {electronicsItems.length > 0 && (
                <ProductSection 
                  title="Mais procurados em Eletrônicos" 
                  items={electronicsItems}
                  loading={electronicsLoading}
                />
              )}
              
              {appliancesItems.length > 0 && (
                <ProductSection 
                  title="Mais procurados em Eletroportáteis" 
                  items={appliancesItems}
                  loading={appliancesLoading}
                />
              )}

              {furnitureItems.length > 0 && (
                <ProductSection 
                  title="Mais procurados em Móveis" 
                  items={furnitureItems}
                  loading={furnitureLoading}
                />
              )}

              {/* Seção de Anúncios Recentes */}
              {recentItems.length > 0 && (
                <ProductSection 
                  title="Anúncios recentes" 
                  items={recentItems}
                  loading={recentLoading}
                />
              )}

              {/* Se não houver anúncios em nenhuma categoria */}
              {!electronicsLoading && !appliancesLoading && !furnitureLoading && !recentLoading &&
               electronicsItems.length === 0 && appliancesItems.length === 0 && 
               furnitureItems.length === 0 && recentItems.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg mb-4">
                    Ainda não há anúncios publicados.
                  </p>
                  <Link
                    to="/OLXique/novo"
                    className="inline-block px-6 py-3 bg-[#FF5400] text-white rounded-lg hover:bg-[#E64A00] transition-colors font-semibold"
                  >
                    Seja o primeiro a anunciar!
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}