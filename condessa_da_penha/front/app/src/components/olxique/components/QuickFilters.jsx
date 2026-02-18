// src/components/olxique/components/QuickFilters.jsx
import React from 'react';
import { SlidersHorizontal, DollarSign, Package, ArrowUpDown } from 'lucide-react';

export default function QuickFilters({ filters, onChange }) {
  const [showPriceFilter, setShowPriceFilter] = React.useState(false);

  const handlePriceChange = (type, value) => {
    onChange({
      ...filters,
      [type]: value === '' ? null : parseFloat(value),
    });
  };

  const handleSortChange = (sort) => {
    onChange({ ...filters, sort });
  };

  const handleConditionChange = (condition) => {
    onChange({ 
      ...filters, 
      condition: filters.condition === condition ? null : condition 
    });
  };

  const clearFilters = () => {
    onChange({
      minPrice: null,
      maxPrice: null,
      condition: null,
      sort: 'recentes',
    });
    setShowPriceFilter(false);
  };

  const hasActiveFilters = filters.minPrice || filters.maxPrice || filters.condition;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Filtros</h3>
          {hasActiveFilters && (
            <span className="px-2 py-0.5 bg-[#FF5400] text-white text-xs rounded-full">
              Ativo
            </span>
          )}
        </div>
        
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-[#FF5400] hover:underline font-medium"
          >
            Limpar
          </button>
        )}
      </div>

      {/* Ordenação */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4" />
          Ordenar por
        </label>
        <select
          value={filters.sort || 'recentes'}
          onChange={(e) => handleSortChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF5400]"
        >
          <option value="recentes">Mais recentes</option>
          <option value="preco_asc">Menor preço</option>
          <option value="preco_desc">Maior preço</option>
        </select>
      </div>

      {/* Condição */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
          <Package className="w-4 h-4" />
          Condição
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'novo', label: 'Novo' },
            { value: 'seminovo', label: 'Seminovo' },
            { value: 'usado', label: 'Usado' },
          ].map((cond) => (
            <button
              key={cond.value}
              onClick={() => handleConditionChange(cond.value)}
              className={`
                px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all
                ${filters.condition === cond.value
                  ? 'border-[#FF5400] bg-orange-50 text-[#FF5400]'
                  : 'border-gray-200 text-gray-700 hover:border-[#FF5400]'
                }
              `}
            >
              {cond.label}
            </button>
          ))}
        </div>
      </div>

      {/* Faixa de Preço */}
      <div>
        <button
          onClick={() => setShowPriceFilter(!showPriceFilter)}
          className="w-full flex items-center justify-between text-sm font-medium text-gray-700 mb-2"
        >
          <span className="flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Faixa de preço
          </span>
          <span className="text-gray-400">
            {showPriceFilter ? '−' : '+'}
          </span>
        </button>
        
        {showPriceFilter && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-600 mb-1">Mínimo</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                  R$
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={filters.minPrice || ''}
                  onChange={(e) => handlePriceChange('minPrice', e.target.value)}
                  placeholder="0,00"
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF5400]"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs text-gray-600 mb-1">Máximo</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                  R$
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={filters.maxPrice || ''}
                  onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
                  placeholder="0,00"
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF5400]"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Resumo dos filtros ativos */}
      {hasActiveFilters && (
        <div className="pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-600 mb-2">Filtros ativos:</p>
          <div className="flex flex-wrap gap-2">
            {filters.condition && (
              <span className="px-2 py-1 bg-orange-100 text-[#FF5400] text-xs rounded-full">
                {filters.condition}
              </span>
            )}
            {filters.minPrice && (
              <span className="px-2 py-1 bg-orange-100 text-[#FF5400] text-xs rounded-full">
                Min: R$ {filters.minPrice}
              </span>
            )}
            {filters.maxPrice && (
              <span className="px-2 py-1 bg-orange-100 text-[#FF5400] text-xs rounded-full">
                Max: R$ {filters.maxPrice}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

