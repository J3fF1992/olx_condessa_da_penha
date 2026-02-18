/**
 * ProtectedRoute - Componente para proteger rotas que requerem autenticação
 * Redireciona para /login se o usuário não estiver autenticado
 */

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import AuthService from '../services/authService';

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const isAuthenticated = AuthService.isAuthenticated();

  if (!isAuthenticated) {
    // Redirecionar para login, salvando a rota atual para retornar após login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
