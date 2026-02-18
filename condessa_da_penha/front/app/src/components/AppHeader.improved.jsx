/**
 * AppHeader - Versão Melhorada
 * 
 * Melhorias implementadas:
 * - Header sticky com backdrop blur
 * - Menu mobile que fecha ao clicar em link
 * - Melhor acessibilidade (ARIA labels, navegação por teclado)
 * - Estados de hover/focus melhorados
 * - Verificação de autenticação
 * - Dropdown melhorado
 */

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, User, X, LogOut, Settings } from 'lucide-react';
import { STORAGE_KEYS, ROUTES } from '../../utils/constants';

export default function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Verificar se está logado
  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    setIsLoggedIn(!!token);
  }, [location.pathname]);

  // Fechar menu ao mudar de rota
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Detectar scroll para mudar estilo do header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_EMAIL);
    localStorage.removeItem(STORAGE_KEYS.IS_LOGGED_IN);
    setIsLoggedIn(false);
    setDropdownOpen(false);
    navigate(ROUTES.HOME);
  };

  const headerClasses = `
    fixed top-0 left-0 w-full z-50 transition-all duration-300
    ${isScrolled 
      ? 'bg-white/95 backdrop-blur-md shadow-md py-3' 
      : 'bg-transparent py-4'
    }
  `;

  return (
    <>
      <header className={headerClasses}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <Link 
            to={ROUTES.HOME} 
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            aria-label="Ir para página inicial"
          >
            <img
              src="/image/condessa_2.png"
              alt="Logo Condessa Da Penha"
              className="w-16 h-16 md:w-20 md:h-20 object-cover"
            />
            <h1 className={`text-lg md:text-xl font-bold ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              Condessa Da Penha
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {isLoggedIn ? (
              // Menu para usuário logado
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg transition-colors
                    ${isScrolled 
                      ? 'text-gray-900 hover:bg-gray-100' 
                      : 'text-white hover:bg-white/10'
                    }
                    focus:outline-none focus:ring-2 focus:ring-[#0054a6] focus:ring-offset-2
                  `}
                  aria-label="Menu do usuário"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                >
                  <User className="w-5 h-5" />
                  <span className="font-semibold">Minha Conta</span>
                  <svg 
                    className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    <Link
                      to={ROUTES.DASHBOARD}
                      className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <Settings className="w-4 h-4" />
                      <span>Configurações</span>
                    </Link>
                    <Link
                      to={ROUTES.OLXIQUE_MY_ADS}
                      className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span>Meus Anúncios</span>
                    </Link>
                    <hr className="my-2" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sair</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // Menu para usuário não logado
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg transition-colors
                    ${isScrolled 
                      ? 'text-gray-900 hover:bg-gray-100' 
                      : 'text-white hover:bg-white/10'
                    }
                    focus:outline-none focus:ring-2 focus:ring-[#0054a6] focus:ring-offset-2
                  `}
                  aria-label="Menu de login"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                >
                  <User className="w-5 h-5" />
                  <span className="font-semibold">Login</span>
                  <svg 
                    className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown de Login */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50">
                    <Link
                      to={ROUTES.LOGIN}
                      className="w-full bg-[#0054a6] text-white font-bold py-2.5 rounded-lg mb-3 hover:bg-[#003e7e] transition-colors flex justify-center items-center focus:outline-none focus:ring-2 focus:ring-[#0054a6] focus:ring-offset-2"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Entrar
                    </Link>
                    <div className="text-center text-gray-700 text-sm">
                      Não tem cadastro?{' '}
                      <Link 
                        to={ROUTES.SIGNUP} 
                        className="text-[#0054a6] font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-[#0054a6] rounded"
                        onClick={() => setDropdownOpen(false)}
                      >
                        Criar conta
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            className={`
              md:hidden p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#0054a6]
              ${isScrolled 
                ? 'text-gray-900 hover:bg-gray-100' 
                : 'text-white hover:bg-white/10'
              }
            `}
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav 
            className={`
              fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 md:hidden
              ${menuOpen ? 'translate-x-0' : 'translate-x-full'}
            `}
            aria-label="Menu de navegação mobile"
          >
            <div className="p-4 border-b">
              <div className="flex items-center justify-between mb-4">
                <img
                  src="/image/condessa_2.png"
                  alt="Logo"
                  className="w-12 h-12"
                />
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-6 h-6 text-gray-700" />
                </button>
              </div>
            </div>

            <div className="p-4 space-y-2">
              {isLoggedIn ? (
                <>
                  <Link
                    to={ROUTES.DASHBOARD}
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to={ROUTES.OLXIQUE_MY_ADS}
                    className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    Meus Anúncios
                  </Link>
                  <hr className="my-2" />
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to={ROUTES.LOGIN}
                    className="block w-full bg-[#0054a6] text-white font-bold py-3 rounded-lg text-center hover:bg-[#003e7e] transition-colors mb-3"
                    onClick={() => setMenuOpen(false)}
                  >
                    Entrar
                  </Link>
                  <Link
                    to={ROUTES.SIGNUP}
                    className="block w-full border-2 border-[#0054a6] text-[#0054a6] font-bold py-3 rounded-lg text-center hover:bg-[#0054a6] hover:text-white transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    Criar conta
                  </Link>
                </>
              )}
            </div>
          </nav>
        </>
      )}
    </>
  );
}
