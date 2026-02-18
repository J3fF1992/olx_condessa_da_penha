import React from 'react';
import { Heart } from 'lucide-react';

export default function AdCard({ title, price, location, isLoggedIn, sellerName, block, contact }) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        {/* Usando uma imagem de placeholder, substitua por item.image */}
        <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-500">
          Imagem do Item
        </div>
        <button className="absolute top-2 right-2 p-1 rounded-full bg-white shadow-md hover:bg-gray-100">
          <Heart className="w-5 h-5 text-gray-400" />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 truncate">{title}</h3>
        <p className="text-orange-500 font-bold mt-1">{price}</p>
        <p className="text-sm text-gray-500 truncate mt-1">{location}</p>
      </div>
    </div>
  );
}