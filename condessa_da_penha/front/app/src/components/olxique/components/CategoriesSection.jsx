import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  Car, 
  Smartphone, 
  Sofa, 
  Shirt, 
  Laptop, 
  Gamepad, 
  Bike,
  Music,
  Camera
} from 'lucide-react';

export default function CategoriesSection() {
  const categories = [
    { name: 'Imóveis', icon: Home, color: 'bg-blue-100 text-blue-600' },
    { name: 'Autos e Peças', icon: Car, color: 'bg-red-100 text-red-600' },
    { name: 'Celulares', icon: Smartphone, color: 'bg-purple-100 text-purple-600' },
    { name: 'Móveis', icon: Sofa, color: 'bg-orange-100 text-orange-600' },
    { name: 'Moda', icon: Shirt, color: 'bg-pink-100 text-pink-600' },
    { name: 'Eletrônicos', icon: Laptop, color: 'bg-indigo-100 text-indigo-600' },
    { name: 'Games', icon: Gamepad, color: 'bg-green-100 text-green-600' },
    { name: 'Esportes', icon: Bike, color: 'bg-cyan-100 text-cyan-600' },
    { name: 'Música', icon: Music, color: 'bg-yellow-100 text-yellow-600' },
    { name: 'Câmeras', icon: Camera, color: 'bg-gray-100 text-gray-600' },
  ];

  return (
    <section className="bg-white py-8 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Categorias populares</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link
                key={index}
                to={`/OLXique?categoria=${category.name.toLowerCase()}`}
                className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <div className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8" />
                </div>
                <span className="text-sm font-medium text-gray-700 text-center group-hover:text-[#FF5400] transition-colors">
                  {category.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
