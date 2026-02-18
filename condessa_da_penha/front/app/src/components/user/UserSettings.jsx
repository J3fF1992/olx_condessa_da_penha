/**
 * UserSettings - Configurações do usuário
 */

import React from 'react';
import { User, Mail, Lock, Bell } from 'lucide-react';
import AuthService from '../../services/authService';

export default function UserSettings() {
  const userEmail = AuthService.getUserEmail();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Configurações</h1>
        <p className="text-gray-600">
          Gerencie suas preferências e informações da conta.
        </p>
      </div>

      <div className="space-y-6">
        {/* Perfil */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 rounded-lg">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Informações do Perfil</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                E-mail
              </label>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={userEmail || ''}
                  disabled
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                />
              </div>
              <p className="mt-1 text-sm text-gray-500">
                O e-mail não pode ser alterado
              </p>
            </div>
          </div>
        </div>

        {/* Segurança */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-100 rounded-lg">
              <Lock className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Segurança</h2>
          </div>
          
          <div className="space-y-4">
            <button className="w-full sm:w-auto px-6 py-2 bg-[#0054a6] text-white rounded-lg hover:bg-[#003e7e] transition-colors font-medium">
              Alterar Senha
            </button>
          </div>
        </div>

        {/* Notificações */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Bell className="w-5 h-5 text-yellow-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Notificações</h2>
          </div>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-gray-900">E-mail de notificações</p>
                <p className="text-sm text-gray-600">Receba atualizações por e-mail</p>
              </div>
              <input type="checkbox" className="w-5 h-5 text-[#0054a6] rounded" defaultChecked />
            </label>
            
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-gray-900">Notificações de novos anúncios</p>
                <p className="text-sm text-gray-600">Seja notificado sobre novos produtos</p>
              </div>
              <input type="checkbox" className="w-5 h-5 text-[#0054a6] rounded" defaultChecked />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
