// src/components/LoginPage.jsx
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';
import AuthService from '../../services/authService';
import GoogleLoginButton from './GoogleLoginButton';

// Define o esquema de validação usando Zod
const loginSchema = z.object({
  email: z.string().email('E-mail inválido.').min(1, 'O e-mail é obrigatório.'),
  password: z.string().min(1, 'A senha é obrigatória.'),
});

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      await AuthService.login(data.email, data.password);
      
      toast.success("Login bem-sucedido! Redirecionando...");

      // Redirecionar para a rota que o usuário tentou acessar ou para a área do usuário
      const from = location.state?.from?.pathname || '/user';
      navigate(from, { replace: true });

    } catch (error) {
      const errorMessage = error.message || "E-mail ou senha incorretos!";
      setError("email", { type: "manual", message: " " });
      setError("password", { type: "manual", message: " " });
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 p-10 bg-white rounded-lg shadow-xl">
        <div>
          <img
            className="mx-auto h-24 w-auto"
            src="/image/condessa_2.png" 
            alt="Condessa Da Penha Logo"
          />
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Faça login na sua conta
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">
                Endereço de E-mail
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-[#0054a6] focus:border-[#0054a6] focus:z-10 sm:text-sm"
                placeholder="Endereço de E-mail"
                {...register("email")}
              />
              {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Senha
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-[#0054a6] focus:border-[#0054a6] focus:z-10 sm:text-sm"
                placeholder="Senha"
                {...register("password")}
              />
              {errors.password && <p className="mt-2 text-sm text-red-600">{errors.password.message}</p>}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-[#0054a6] focus:ring-[#0054a6] border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                Lembrar-me
              </label>
            </div>

            <div className="text-sm">
              <Link to="/forgot-password" className="font-medium text-[#0054a6] hover:text-[#003a7a]">
                Esqueceu sua senha?
              </Link>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#0054a6] hover:bg-[#003a7a] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0054a6]"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Entrando...' : 'Entrar'}
            </button>
          </div>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Ou</span>
          </div>
        </div>

        <GoogleLoginButton />

        <div className="text-center text-sm text-gray-600">
          Não tem uma conta?{' '}
          <Link to="/signup" className="font-medium text-[#0054a6] hover:text-[#003a7a]">
            Crie uma agora!
          </Link>
        </div>
      </div>
    </div>
  );
}