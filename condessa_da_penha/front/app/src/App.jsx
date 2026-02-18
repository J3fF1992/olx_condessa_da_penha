// src/App.jsx
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

// Páginas Principais
import HomePage from './HomePage';
import SignupPage from './components/SignupPage';
import LoginPage from './components/auth/LoginPage';
import CompleteProfilePage from './components/auth/CompleteProfilePage';
import PoliticaPrivacidade from './components/PoliticaPrivacidade';

// Área do Usuário
import ProtectedRoute from './components/ProtectedRoute';
import UserArea from './components/user/UserArea';

// OLXique (Marketplace)
import OLXiquePage from './components/olxique/OLXiqueHomePage';
import CreateAdPage from './components/olxique/CreateAdPage';
import ProductDetailPage from './components/olxique/ProductDetailPage';
import MyAdsPage from './components/olxique/MyAdsPage';
import FavoritesPage from './components/olxique/FavoritesPage';

// WeFood (Delivery)
import WeFoodPage from './components/wefood/WeFoodPage';
import RestaurantDetailPage from './components/wefood/RestaurantDetailPage';

// Xuittwer (Rede Social)
import Xuittwer from './components/XuittwerPage';

// ReclameAli (Ouvidoria)
import ReclameAliPage from './components/ReclameAliPage';

// Informe (Comunicados)
import Informe from './components/InformePage';

// Layout
import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';

function AppContent() {
  const location = useLocation();
  const isUserArea = location.pathname.startsWith('/user');

  return (
    <div className="font-sans bg-white text-gray-900 min-h-screen">
      {!isUserArea && <AppHeader />}
      <main>
        <Routes>
          {/* Rotas Principais */}
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/complete-profile" element={<CompleteProfilePage />} />
          <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
          
          {/* OLXique (Marketplace) - 5 Rotas */}
          <Route path="/OLXique" element={<OLXiquePage />} />
          <Route path="/OLXique/novo" element={<CreateAdPage />} />
          <Route path="/OLXique/produto/:id" element={<ProductDetailPage />} />
          <Route path="/OLXique/meus-anuncios" element={<MyAdsPage />} />
          <Route path="/OLXique/favoritos" element={<FavoritesPage />} />
          
          {/* WeFood (Delivery) - 2 Rotas */}
          <Route path="/WeFood" element={<WeFoodPage />} />
          <Route path="/WeFood/restaurant/:id" element={<RestaurantDetailPage />} />
          
          {/* Xuittwer (Rede Social) */}
          <Route path="/Xuittwer" element={<Xuittwer />} />
          
          {/* ReclameAli (Ouvidoria) */}
          <Route path="/ReclameAli" element={<ReclameAliPage />} />
          
          {/* Informe (Comunicados) */}
          <Route path="/Informe" element={<Informe />} />
          
          {/* Área do Usuário (Protegida) */}
          <Route 
            path="/user/*" 
            element={
              <ProtectedRoute>
                <UserArea />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
      {!isUserArea && <AppFooter />}
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
