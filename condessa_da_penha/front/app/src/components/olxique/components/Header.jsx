// src/components/olxique/components/Header.jsx
import React from 'react';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Header({ search, setSearch }) {
  return (
    <header className="bg-white shadow-sm py-4">
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Lado esquerdo: Logo */}
        <div className="flex items-center space-x-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center bg-white rounded-full p-1 shadow-sm">
              <img
                src="/olxique/olxique-icon.png"
                alt="OLXique"
                className="h-7 w-7"
              />
            </div>
            <span className="text-2xl font-bold text-[#FF5400]">OLXique</span>
          </Link>
        </div>

        {/* Centro: Barra de Busca */}
        <div className="flex-1 max-w-xl mx-6 relative hidden md:flex">
          <input
            type="text"
            placeholder="Buscar 'Apartamento'"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>

        {/* Lado direito: Links e Botões de Ação */}
        <div className="flex items-center space-x-4">
          <nav className="hidden lg:flex items-center space-x-6">
            <a href="#" className="hover:text-orange-500">Plano Profissional</a>
            <a href="#" className="hover:text-orange-500">Meus Anúncios</a>
            <a href="#" className="hover:text-orange-500">Chat</a>
          </nav>
          <button className="text-gray-600 hover:text-orange-500 hidden sm:block">
            Entrar
          </button>
          <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors whitespace-nowrap">
            Anunciar grátis
          </button>
        </div>
      </div>
    </header>
  );
}
