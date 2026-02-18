/**
 * CompleteProfilePage - Completar dados após signup Google
 * Frontend: apenas coleta bloco/apartamento
 * Backend: valida e salva
 */

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import apiClient from '../../services/apiClient';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import { useLoading } from '../../hooks/useLoading';
import toast from 'react-hot-toast';

const profileSchema = z.object({
  bloco: z
    .string('Bloco obrigatório')
    .regex(/^[1-7]$/, 'Bloco deve ser um número entre 1 e 7'),
  
  apartamento: z
    .string('Apartamento obrigatório')
    .regex(/^\d{3}$/, 'Apartamento deve ter 3 dígitos (ex: 101)'),
});

function CompleteProfilePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { handleError } = useErrorHandler();
  const { loading, withLoading } = useLoading();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    mode: 'onBlur',
  });

  const userData = location.state?.userData || {};

  const onSubmit = async (data) => {
    await withLoading(async () => {
      try {
        // Backend valida e salva
        await apiClient.put('/api/users/me', data);

        toast.success('Perfil completado!');
        navigate('/');

      } catch (error) {
        handleError(error, 'Erro ao completar perfil');
      }
    });
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">Bem-vindo, {userData.nome_completo}!</h1>
      <p className="text-gray-600 mb-6">Onde você mora no condomínio?</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Bloco</label>
            <input
              {...register('bloco')}
              type="text"
              placeholder="A"
              maxLength="1"
              className="w-full px-3 py-2 border rounded-lg uppercase"
            />
            {errors.bloco && <span className="text-red-500 text-sm">{errors.bloco.message}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium">Apartamento</label>
            <input
              {...register('apartamento')}
              type="text"
              placeholder="101"
              maxLength="3"
              className="w-full px-3 py-2 border rounded-lg"
            />
            {errors.apartamento && <span className="text-red-500 text-sm">{errors.apartamento.message}</span>}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 text-white py-2 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50"
        >
          {loading ? 'Salvando...' : 'Continuar'}
        </button>
      </form>
    </div>
  );
}

export default CompleteProfilePage;
