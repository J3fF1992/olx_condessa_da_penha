// src/components/olxique/components/SellerInfo.jsx
import React from 'react';
import { User, MapPin, Calendar, Star, MessageCircle, Phone } from 'lucide-react';

/**
 * SellerInfo - Informações do vendedor
 * @param {Object} seller - Dados do vendedor
 * @param {Object} contact - Informações de contato
 * @param {Function} onContact - Callback para contato
 */
export default function SellerInfo({ seller, contact, onContact }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long' };
    return date.toLocaleDateString('pt-BR', options);
  };

  const handleWhatsApp = () => {
    if (contact?.whatsapp) {
      const phone = contact.whatsapp.replace(/\D/g, '');
      const message = encodeURIComponent('Olá! Vi seu anúncio no OLXique e tenho interesse.');
      window.open(`https://wa.me/55${phone}?text=${message}`, '_blank');
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
      {/* Header do Vendedor */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Informações do Vendedor
        </h3>
        
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-gradient-to-br from-[#FF5400] to-[#E04900] rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {seller?.nome_completo?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h4 className="text-lg font-semibold text-gray-900 truncate">
              {seller?.nome_completo || 'Usuário'}
            </h4>
            
            <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span>
                {seller?.bloco && seller?.apartamento 
                  ? `Bloco ${seller.bloco}, Apt ${seller.apartamento}`
                  : 'Condomínio Condessa da Penha'
                }
              </span>
            </div>

            {seller?.member_since && (
              <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                <Calendar className="w-4 h-4 flex-shrink-0" />
                <span>Membro desde {formatDate(seller.member_since)}</span>
              </div>
            )}

            {/* Avaliação (se disponível) */}
            {seller?.rating && (
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-gray-900">
                    {seller.rating.toFixed(1)}
                  </span>
                </div>
                {seller.total_reviews && (
                  <span className="text-sm text-gray-600">
                    ({seller.total_reviews} avaliações)
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200" />

      {/* Estatísticas (opcional) */}
      {(seller?.total_ads || seller?.response_rate) && (
        <>
          <div className="grid grid-cols-2 gap-4">
            {seller.total_ads && (
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-[#FF5400]">
                  {seller.total_ads}
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  Anúncios ativos
                </div>
              </div>
            )}
            
            {seller.response_rate && (
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-[#FF5400]">
                  {seller.response_rate}%
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  Taxa de resposta
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200" />
        </>
      )}

      {/* Botões de Contato */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-700">
          Entre em contato:
        </p>

        {/* Chat Interno */}
        {contact?.internal_chat && (
          <button
            onClick={() => onContact?.('chat')}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#FF5400] text-white font-medium rounded-lg hover:bg-[#E04900] transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Enviar Mensagem
          </button>
        )}

        {/* WhatsApp */}
        {contact?.whatsapp && (
          <button
            onClick={handleWhatsApp}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] text-white font-medium rounded-lg hover:bg-[#20BA5A] transition-colors"
          >
            <Phone className="w-5 h-5" />
            WhatsApp
          </button>
        )}

        {!contact?.internal_chat && !contact?.whatsapp && (
          <div className="p-4 bg-gray-50 rounded-lg text-center text-sm text-gray-600">
            Vendedor não disponibilizou formas de contato
          </div>
        )}
      </div>

      {/* Dicas de Segurança */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm font-medium text-blue-900 mb-2">
          🛡️ Dicas de Segurança
        </p>
        <ul className="text-xs text-blue-800 space-y-1">
          <li>• Prefira encontros em locais públicos no condomínio</li>
          <li>• Inspecione o produto antes de pagar</li>
          <li>• Evite pagamentos antecipados</li>
          <li>• Desconfie de preços muito abaixo do mercado</li>
        </ul>
      </div>
    </div>
  );
}

