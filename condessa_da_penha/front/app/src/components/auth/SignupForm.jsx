/**
 * SignupForm - Formulário de registro tradicional
 * Email + senha + dados de perfil
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { useErrorHandler } from '../../hooks/useErrorHandler';
import { useLoading } from '../../hooks/useLoading';
import apiClient from '../../services/apiClient';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import toast from 'react-hot-toast';

// Validação Zod
const signupSchema = z.object({
  email: z
    .string('Email obrigatório')
    .email('Email inválido')
    .toLowerCase(),
  
  password: z
    .string('Senha obrigatória')
    .min(8, 'Senha deve ter no mínimo 8 caracteres')
    .regex(/[A-Z]/, 'Deve conter letra maiúscula')
    .regex(/[0-9]/, 'Deve conter número')
    .regex(/[!@#$%^&*]/, 'Deve conter caractere especial (!@#$%^&*)'),
  
  confirmPassword: z.string('Confirmação obrigatória'),
  
  nome_completo: z
    .string('Nome obrigatório')
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(255, 'Nome muito longo'),
  
  bloco: z
    .string('Bloco obrigatório')
    .regex(/^[1-7]$/, 'Bloco deve ser um número entre 1 e 7'),
  
  apartamento: z
    .string('Apartamento obrigatório')
    .regex(/^\d{3}$/, 'Apartamento deve ter 3 dígitos (ex: 101)'),
  
  telefone: z
    .string('Telefone obrigatório')
    .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, 'Formato: (11) 98765-4321')
    .optional()
    .or(z.literal('')),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Senhas não coincidem',
  path: ['confirmPassword'],
});

function SignupForm() {
  const navigate = useNavigate();
  const { handleError } = useErrorHandler();
  const { loading, withLoading } = useLoading();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signupSchema),
    mode: 'onBlur',
  });

  const onSubmit = async (data) => {
    await withLoading(async () => {
      try {
        // Preparar dados (remover confirmPassword)
        const { confirmPassword, ...signupData } = data;

        // Chamar endpoint de registro
        const response = await apiClient.post('/auth/register', signupData);

        // Se sucesso, salvar token (como no login)
        if (response.data.access_token) {
          localStorage.setItem('access_token', response.data.access_token);
          localStorage.setItem('usuarioEmail', response.data.email);
        }

        toast.success('Conta criada com sucesso!');
        
        // Redirecionar para home ou profile (dependendo de dados completos)
        setTimeout(() => {
          navigate('/');
        }, 1500);

      } catch (error) {
        handleError(error, 'Erro ao criar conta');
      }
    });
  };

  if (loading) return <LoadingSpinner text="Criando conta..." />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Email */}
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          {...register('email')}
          type="email"
          placeholder="seu@email.com"
          className="w-full px-3 py-2 border rounded-lg"
        />
        {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
      </div>

      {/* Senha */}
      <div>
        <label className="block text-sm font-medium">Senha</label>
        <input
          {...register('password')}
          type="password"
          placeholder="Senha forte com maiúscula, número e !@#$"
          className="w-full px-3 py-2 border rounded-lg"
        />
        {errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}
      </div>

      {/* Confirmar Senha */}
      <div>
        <label className="block text-sm font-medium">Confirmar Senha</label>
        <input
          {...register('confirmPassword')}
          type="password"
          placeholder="Repita a senha"
          className="w-full px-3 py-2 border rounded-lg"
        />
        {errors.confirmPassword && <span className="text-red-500 text-sm">{errors.confirmPassword.message}</span>}
      </div>

      {/* Nome Completo */}
      <div>
        <label className="block text-sm font-medium">Nome Completo</label>
        <input
          {...register('nome_completo')}
          type="text"
          placeholder="João Silva"
          className="w-full px-3 py-2 border rounded-lg"
        />
        {errors.nome_completo && <span className="text-red-500 text-sm">{errors.nome_completo.message}</span>}
      </div>

      {/* Bloco e Apartamento em uma linha */}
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

      {/* Telefone (Opcional) */}
      <div>
        <label className="block text-sm font-medium">Telefone (Opcional)</label>
        <input
          {...register('telefone')}
          type="tel"
          placeholder="(11) 98765-4321"
          className="w-full px-3 py-2 border rounded-lg"
        />
        {errors.telefone && <span className="text-red-500 text-sm">{errors.telefone.message}</span>}
      </div>

      {/* Botão Criar Conta */}
      <button
        type="submit"
        className="w-full bg-emerald-600 text-white py-2 rounded-lg font-medium hover:bg-emerald-700"
      >
        Criar Conta
      </button>

      {/* Link Login */}
      <p className="text-center text-sm text-gray-600">
        Já tem conta? <a href="/login" className="text-emerald-600 hover:underline">Faça login</a>
      </p>
    </form>
  );
}

export default SignupForm;
