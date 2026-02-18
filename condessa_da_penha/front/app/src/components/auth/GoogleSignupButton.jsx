/**
 * GoogleSignupButton - Botão Google para signup
 * Frontend simples: envia token para backend
 * Backend processa: verifica, cria conta, retorna JWT
 */

import { GoogleLogin } from '@react-oauth/google';
import googleAuthService from '../../services/googleAuthService';
import { useNavigate } from 'react-router-dom';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import toast from 'react-hot-toast';

function GoogleSignupButton() {
  const navigate = useNavigate();
  const { handleError } = useErrorHandler();

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const googleToken = credentialResponse.credential;
      const userData = await googleAuthService.verifyGoogleToken(googleToken);

      toast.success('Bem-vindo!');
      
      // Backend retorna indicação se precisa completar perfil
      if (userData.profile_complete === false) {
        navigate('/complete-profile', { state: { userData } });
      } else {
        navigate('/');
      }

    } catch (error) {
      handleError(error, 'Erro ao criar conta com Google');
    }
  };

  const handleGoogleError = () => {
    handleError(new Error('Google login falhou'), 'Erro ao autenticar com Google');
  };

  return (
    <div className="flex justify-center">
      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
        text="signup_with"
        size="large"
      />
    </div>
  );
}

export default GoogleSignupButton;
