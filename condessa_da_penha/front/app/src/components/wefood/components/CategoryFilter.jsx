// src/components/wefood/components/CategoryFilter.jsx
import React from 'react';

export default function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-16 z-10">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300">
          {/* Todas */}
          <button
            onClick={() => onSelectCategory(null)}
            className={`
              flex-shrink-0 px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap
              ${!selectedCategory
                ? 'bg-[#EA1D2C] text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }
            `}
          >
            🍽️ Todas
          </button>

          {/* Categorias */}
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.slug)}
              className={`
                flex-shrink-0 px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap
                ${selectedCategory === category.slug
                  ? 'bg-[#EA1D2C] text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

