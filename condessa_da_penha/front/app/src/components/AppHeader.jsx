// src/components/AppHeader.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, User, X } from "lucide-react";

// O componente agora não precisa da prop 'onMenuToggle'
export default function AppHeader() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50 py-4 bg-transparent">
      <div className="max-w-8xl mx-auto px-4 flex justify-between items-center">
        <Link 
          to="/" 
          className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer"
          aria-label="Ir para página inicial"
        >
          <img
            src="/image/condessa_2.png"
            alt="Logo Condessa Da Penha"
            className="w-20 h-20 object-cover"
          />
          <h1 className="text-xl font-bold text-black">Condessa Da Penha</h1>
        </Link>
        {/* Desktop menu */}
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <div className="relative group">
            <button className="flex items-center gap-2 text-black hover:text-gray-300 focus:outline-none">
              <User className="w-5 h-5" />
              <span className="font-semibold">Login</span>
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {/* Dropdown de login/cadastro */}
            <div className="absolute right-0 mt-2 w-56 bg-white rounded shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto transition-all duration-150 z-50 p-6">
              <Link to="/login" className="w-full bg-[#0054a6] text-white font-bold py-2 rounded mb-3 hover:bg-[#003e7e] transition flex justify-center items-center">
                Entrar
              </Link>
              <div className="text-center text-gray-700 text-sm">
                Não tem cadastro? <Link to="/signup" className="text-[#0054a6] font-semibold hover:underline">Criar conta</Link>
              </div>
            </div>
          </div>
        </nav>
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
            className="focus:outline-none"
          >
            {menuOpen ? <X className="w-6 h-6 text-black" /> : <Menu className="w-6 h-6 text-black" />}
          </button>
        </div>
      </div>
    </header>
  );
}