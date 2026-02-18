/**
 * Favorites - Componente para exibir os favoritos do usuário
 * Redireciona para a página existente de Favoritos
 */

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Favorites() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/OLXique/favoritos', { replace: true });
  }, [navigate]);

  return null;
}
