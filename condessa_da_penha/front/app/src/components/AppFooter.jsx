// src/components/AppFooter.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";

export default function AppFooter() {
  return (
    <footer className="bg-white border-t border-gray-200 py-12 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-700">
        <div>
          <img src="/image/update2.png" className="w-16 h-16 mb-2" alt="Logo" />
          <p>Seu condomínio, sua plataforma.</p>
        </div>
        <div>
          <h4 className="font-semibold text-[#0054a6] mb-2">Institucional</h4>
          <ul className="space-y-1">
            <li><a href="#sobre">Sobre Nós</a></li>
            <li><Link to="/politica-de-privacidade">Política de privacidade</Link></li>
            <li><a href="#produtos">Produtos</a></li>
            <li><a href="#contato">Contato</a></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-[#0054a6] mb-2">Ajuda</h4>
          <ul className="space-y-1">
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#trocas">Fale Conosco</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-[#0054a6] mb-2">Siga-nos</h4>
          <div className="flex gap-3">
            <a href="#"><Facebook className="w-5 h-5" /></a>
            <a href="#"><Instagram className="w-5 h-5" /></a>
            <a href="#"><Youtube className="w-5 h-5" /></a>
            <a
              href="https://www.linkedin.com/company/republica-dos-pets/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-8 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Condessa Da Penha. Todos os direitos reservados.
      </div>
    </footer>
  );
}