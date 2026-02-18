/**
 * MyAds - Componente para exibir os anúncios do usuário
 * Redireciona para a página existente de Meus Anúncios
 */

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MyAds() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/OLXique/meus-anuncios', { replace: true });
  }, [navigate]);

  return null;
}
