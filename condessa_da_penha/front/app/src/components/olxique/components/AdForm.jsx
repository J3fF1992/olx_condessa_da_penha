// src/components/olxique/components/AdForm.jsx
import React from 'react';
import { DollarSign, Tag, Package } from 'lucide-react';

const CATEGORIAS = [
  { value: 'eletronicos', label: 'Eletrônicos', icon: '📱' },
  { value: 'moveis', label: 'Móveis', icon: '🪑' },
  { value: 'casa_decoracao_utensilios', label: 'Casa e Decoração', icon: '🏠' },
  { value: 'informatica', label: 'Informática', icon: '💻' },
  { value: 'eletro', label: 'Eletrodomésticos', icon: '🔌' },
  { value: 'esportes_fitness', label: 'Esportes e Fitness', icon: '⚽' },
  { value: 'moda_beleza', label: 'Moda e Beleza', icon: '👕' },
  { value: 'artigos_infantis', label: 'Artigos Infantis', icon: '👶' },
  { value: 'games', label: 'Games', icon: '🎮' },
  { value: 'musica_hobbies', label: 'Música e Hobbies', icon: '🎸' },
  { value: 'livros', label: 'Livros', icon: '📚' },
  { value: 'animais_estimacao', label: 'Animais de Estimação', icon: '🐶' },
  { value: 'servicos', label: 'Serviços', icon: '🔧' },
  { value: 'outros', label: 'Outros', icon: '📦' },
];

const CONDICOES = [
  { value: 'novo', label: 'Novo', description: 'Nunca usado' },
  { value: 'seminovo', label: 'Seminovo', description: 'Pouco usado, em ótimo estado' },
  { value: 'usado', label: 'Usado', description: 'Usado com sinais de uso' },
  { value: 'recondicionado', label: 'Recondicionado', description: 'Restaurado/reformado' },
];

/**
 * AdForm - Formulário para criar/editar anúncio
 * @param {Object} formData - Dados do formulário
 * @param {Function} onChange - Callback quando dados mudam
 * @param {Object} errors - Erros de validação
 */
export default function AdForm({ formData, onChange, errors = {} }) {
  const handleChange = (field, value) => {
    onChange({ ...formData, [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Título */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Título do anúncio *
        </label>
        <input
          type="text"
          value={formData.title || ''}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder="Ex: iPhone 12 64GB Preto"
          maxLength={100}
          className={`
            w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 
            ${errors.title 
              ? 'border-red-300 focus:ring-red-500' 
              : 'border-gray-300 focus:ring-[#FF5400]'
            }
          `}
        />
        <div className="flex justify-between mt-1">
          {errors.title && (
            <p className="text-sm text-red-600">{errors.title}</p>
          )}
          <p className="text-xs text-gray-500 ml-auto">
            {formData.title?.length || 0}/100
          </p>
        </div>
      </div>

      {/* Categoria */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Categoria *
        </label>
        <select
          value={formData.category || ''}
          onChange={(e) => handleChange('category', e.target.value)}
          className={`
            w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 
            ${errors.category 
              ? 'border-red-300 focus:ring-red-500' 
              : 'border-gray-300 focus:ring-[#FF5400]'
            }
          `}
        >
          <option value="">Selecione uma categoria</option>
          {CATEGORIAS.map(cat => (
            <option key={cat.value} value={cat.value}>
              {cat.icon} {cat.label}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="text-sm text-red-600 mt-1">{errors.category}</p>
        )}
      </div>

      {/* Condição */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Condição *
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CONDICOES.map(cond => (
            <button
              key={cond.value}
              type="button"
              onClick={() => handleChange('condition', cond.value)}
              className={`
                p-4 border-2 rounded-lg text-left transition-all
                ${formData.condition === cond.value
                  ? 'border-[#FF5400] bg-orange-50'
                  : 'border-gray-200 hover:border-[#FF5400] hover:bg-gray-50'
                }
              `}
            >
              <div className="flex items-center gap-2 mb-1">
                <Package className="w-5 h-5 text-[#FF5400]" />
                <span className="font-medium text-gray-900">{cond.label}</span>
              </div>
              <p className="text-xs text-gray-500">{cond.description}</p>
            </button>
          ))}
        </div>
        {errors.condition && (
          <p className="text-sm text-red-600 mt-1">{errors.condition}</p>
        )}
      </div>

      {/* Preço */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Preço *
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="text-gray-500">R$</span>
          </div>
          <input
            type="number"
            step="0.01"
            min="0"
            value={formData.price || ''}
            onChange={(e) => handleChange('price', parseFloat(e.target.value) || '')}
            placeholder="0,00"
            className={`
              w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 
              ${errors.price 
                ? 'border-red-300 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-[#FF5400]'
              }
            `}
          />
        </div>
        {errors.price && (
          <p className="text-sm text-red-600 mt-1">{errors.price}</p>
        )}
      </div>

      {/* Descrição */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Descrição *
        </label>
        <textarea
          value={formData.description || ''}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Descreva seu produto com detalhes: estado de conservação, tempo de uso, motivo da venda, etc."
          rows={6}
          maxLength={500}
          className={`
            w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 resize-none
            ${errors.description 
              ? 'border-red-300 focus:ring-red-500' 
              : 'border-gray-300 focus:ring-[#FF5400]'
            }
          `}
        />
        <div className="flex justify-between mt-1">
          {errors.description && (
            <p className="text-sm text-red-600">{errors.description}</p>
          )}
          <p className="text-xs text-gray-500 ml-auto">
            {formData.description?.length || 0}/500
          </p>
        </div>
      </div>

      {/* Formas de Contato */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Formas de contato
        </label>
        
        {/* WhatsApp */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="enable-whatsapp"
              checked={formData.enableWhatsapp || false}
              onChange={(e) => handleChange('enableWhatsapp', e.target.checked)}
              className="mt-1 w-4 h-4 text-[#FF5400] border-gray-300 rounded focus:ring-[#FF5400]"
            />
            <div className="flex-1">
              <label htmlFor="enable-whatsapp" className="font-medium text-gray-700 cursor-pointer">
                WhatsApp
              </label>
              {formData.enableWhatsapp && (
                <input
                  type="tel"
                  value={formData.contact_whatsapp || ''}
                  onChange={(e) => handleChange('contact_whatsapp', e.target.value)}
                  placeholder="(11) 99999-9999"
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF5400]"
                />
              )}
            </div>
          </div>

          {/* Chat Interno */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="enable-chat"
              checked={formData.contact_internal !== false}
              onChange={(e) => handleChange('contact_internal', e.target.checked)}
              className="mt-1 w-4 h-4 text-[#FF5400] border-gray-300 rounded focus:ring-[#FF5400]"
            />
            <div className="flex-1">
              <label htmlFor="enable-chat" className="font-medium text-gray-700 cursor-pointer">
                Chat interno (recomendado)
              </label>
              <p className="text-sm text-gray-500 mt-1">
                Permite que interessados te enviem mensagens pelo sistema
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800 font-medium mb-2">
          ℹ️ Informações importantes:
        </p>
        <ul className="text-xs text-blue-700 space-y-1 list-disc list-inside">
          <li>Anúncios com fotos recebem 5x mais visualizações</li>
          <li>Seja honesto sobre o estado do produto</li>
          <li>Responda rapidamente aos interessados</li>
          <li>Você pode editar ou pausar o anúncio a qualquer momento</li>
        </ul>
      </div>
    </div>
  );
}

