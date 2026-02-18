// src/components/SignupPage.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import SignupForm from './auth/SignupForm';
import GoogleSignupButton from './auth/GoogleSignupButton';

export default function SignupPage() {
  const [method, setMethod] = useState(null); // null, 'email'

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 p-10 bg-white rounded-lg shadow-xl">
        {method === null ? (
          <>
            <div>
              <img
                className="mx-auto h-24 w-auto"
                src="/image/condessa_2.png"
                alt="Condessa Da Penha Logo"
              />
              <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                Crie sua conta
              </h2>
            </div>
            <div className="mt-8 space-y-4">
              <button
                onClick={() => setMethod('email')}
                className="group relative w-full flex justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-600"
              >
                <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                  <Mail className="h-5 w-5 text-gray-500 group-hover:text-gray-600" aria-hidden="true" />
                </span>
                Criar conta com e-mail
              </button>
            </div>

            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">ou</span>
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-300" />
              </div>
            </div>

            <GoogleSignupButton />

            <div className="text-center text-sm text-gray-600">
              Já tem uma conta?{' '}
              <Link to="/login" className="font-medium text-emerald-600 hover:text-emerald-700">
                Fazer login
              </Link>
            </div>

            <div className="mt-8 text-center text-xs text-gray-500">
              Ao continuar, você concorda com os{' '}
              <a href="#" className="font-medium text-emerald-600 hover:text-emerald-700">Termos e condições</a>{' '}
              e a{' '}
              <Link to="/politica-de-privacidade" className="font-medium text-emerald-600 hover:text-emerald-700">Política de privacidade</Link>
            </div>
          </>
        ) : method === 'email' ? (
          <div>
            <button
              onClick={() => setMethod(null)}
              className="text-gray-600 hover:text-gray-800 mb-4 flex items-center gap-2 text-sm"
            >
              ← Voltar
            </button>
            <img
              className="mx-auto h-16 w-auto mb-6"
              src="/image/condessa_2.png"
              alt="Condessa Da Penha Logo"
            />
            <SignupForm />
          </div>
        ) : null}
      </div>
    </div>
  );
}
