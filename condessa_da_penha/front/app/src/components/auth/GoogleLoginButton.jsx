/**
 * GoogleLoginButton - Botão Google para login
 * Frontend simples: envia token para backend
 * Backend processa: valida, retorna JWT ou erro
 */

import { GoogleLogin } from '@react-oauth/google';
import googleAuthService from '../../services/googleAuthService';
import { useNavigate } from 'react-router-dom';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import toast from 'react-hot-toast';

function GoogleLoginButton() {
  const navigate = useNavigate();
  const { handleError } = useErrorHandler();

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const googleToken = credentialResponse.credential;
      await googleAuthService.verifyGoogleToken(googleToken);

      toast.success('Bem-vindo!');
      navigate('/');

    } catch (error) {
      handleError(error, 'Erro ao fazer login com Google');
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
        text="signin_with"
        size="large"
      />
    </div>
  );
}

export default GoogleLoginButton;
