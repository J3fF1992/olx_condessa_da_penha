import React from 'react';
import ProductCard from './ProductCard';
import { SkeletonCard } from '../../ui/Skeleton';

export default function ProductSection({ title, items, loading = false }) {
  // Não renderizar se não tiver título e não estiver carregando
  if (!title && (!items || items.length === 0) && !loading) return null;
  
  // Não renderizar se não tiver itens e não estiver carregando
  if ((!items || items.length === 0) && !loading) return null;

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {title && (
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            {items && items.length > 0 && (
              <a 
                href="#" 
                className="text-sm font-medium text-[#FF5400] hover:underline hidden sm:block"
              >
                Ver todos
              </a>
            )}
          </div>
        )}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {items.map(item => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}