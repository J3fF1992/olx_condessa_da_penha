// src/HomePage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, ShoppingBag, MessageSquare, Briefcase, FileText, Smartphone } from 'lucide-react';
import ServiceCard from './components/ServiceCard';

export default function HomePage() {
  return (
    <div className="font-sans">
      {/* Seção de Boas-Vindas com Vídeo de Fundo */}
      <section className="relative h-screen flex items-center justify-center text-white text-center overflow-hidden">
        {/* Elemento de Vídeo */}
        <video 
          autoPlay 
          loop 
          muted 
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          {/* O caminho do vídeo deve ser absoluto, a partir da pasta 'public' */}
          <source src="/video/condominio.mp4" type="video/mp4" />
          Seu navegador não suporta a tag de vídeo.
        </video>
        
        {/* Overlay para o Texto */}
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        
        {/* Conteúdo da Seção */}
        <div className="relative z-20 p-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4">
            Bem-vindo à Condessa Da Penha
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-light max-w-2xl mx-auto">
            Sua plataforma completa para viver e se conectar com seu condomínio.
          </p>
        </div>
      </section>

      {/* Seção de Serviços */}
      <section className="py-12 px-4 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
            Nossos Serviços
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              title="WeFood"
              description="Acompanhe pedidos de delivery de forma fácil e rápida."
              icon={<ChefHat />}
              to="/WeFood"
            />
            <ServiceCard 
              title="Xuittwer"
              description="Comunique-se com seus vizinhos e a administração."
              icon={<MessageSquare />}
              to="/Xuittwer"
            />
            <ServiceCard 
              title="ReclameAli"
              description="Registre e acompanhe reclamações e sugestões."
              icon={<Briefcase />}
              to="/ReclameAli"
            />
            <ServiceCard 
              title="OLXique"
              description="Encontre ou venda produtos dentro do seu condomínio."
              icon={<ShoppingBag />}
              to="/OLXique"
            />
            <ServiceCard 
              title="Informe"
              description="Acesse comunicados e documentos importantes do condomínio."
              icon={<FileText />}
              to="/Informe"
            />
            <ServiceCard 
              title="Login"
              description="Acesse seu perfil de morador e a plataforma de serviços."
              icon={<Smartphone />}
              to="/login"
            />
          </div>
        </div>
      </section>
    </div>
  );
}