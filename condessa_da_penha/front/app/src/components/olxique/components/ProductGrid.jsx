import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ items }) {
  if (!items || items.length === 0) {
    return (
      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Nenhum produto encontrado.
        </h2>
      </section>
    );
  }

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Mais procurados em Ar-condicionados
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {items.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}