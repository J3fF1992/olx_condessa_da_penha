import React from 'react';

// O componente PrivacyModal recebe uma prop `onClose`
export default function PrivacyModal({ onClose }) {
  return (
    <div className="fixed bottom-0 right-0 m-4 w-96 max-w-full z-50">
      <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4">
        {/* Título e botão de fechar */}
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-bold text-gray-800">Controle sua privacidade</h4>
          {/* Botão para fechar o modal, pode ser usado para fechar o modal */}
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            &times;
          </button>
        </div>

        {/* Conteúdo do aviso de privacidade */}
        <p className="text-sm text-gray-600 mb-4">
          Nosso site usa cookies para melhorar a navegação.
        </p>
        <div className="flex flex-wrap text-sm text-blue-600 space-x-4 mb-4">
          <a href="#" className="hover:underline">Política de Privacidade</a>
          <a href="#" className="hover:underline">Política de Cookies</a>
          <a href="#" className="hover:underline">Termos de uso</a>
        </div>

        {/* Botões de ação */}
        <div className="flex space-x-2">
          <button className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors">
            Editar preferências
          </button>
          <button onClick={onClose} className="flex-1 bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 transition-colors">
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}