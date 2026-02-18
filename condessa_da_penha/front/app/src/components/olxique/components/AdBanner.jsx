import React from 'react';

// O componente AdBanner é uma função que retorna JSX
export default function AdBanner() {
  return (
    <a href="#" className="flex justify-between items-center bg-white p-4 my-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      {/* Lado esquerdo com texto e link */}
      <div className="flex-1 flex flex-col justify-center items-start text-gray-800">
        <h3 className="text-xl font-bold">
          APROVEITE MAIS DE 1.400 JOGOS!
        </h3>
        <p className="text-sm text-gray-600">
          VENHA PRA CASSINO!
        </p>
      </div>

      {/* Lado direito com a imagem/ícone */}
      <div className="hidden md:flex justify-center items-center">
        {/* Substitua por uma imagem real ou um ícone */}
        <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
          <span className="text-sm text-gray-500">Imagem do Ad</span>
        </div>
      </div>
    </a>
  );
}