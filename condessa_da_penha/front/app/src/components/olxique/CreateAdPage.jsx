// src/components/olxique/CreateAdPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, CheckCircle } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import AdForm from './components/AdForm';
import { ENDPOINTS } from '../../utils/constants';
import AuthService from '../../services/authService';
import { useOLXiqueRefresh } from '../../contexts/OLXiqueRefreshContext';

export default function CreateAdPage() {
  const navigate = useNavigate();
  const { triggerRefresh } = useOLXiqueRefresh();
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    condition: '',
    price: '',
    description: '',
    contact_whatsapp: '',
    contact_internal: true,
    enableWhatsapp: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Validar imagens
    if (images.length === 0) {
      newErrors.images = 'Adicione pelo menos 1 foto';
    }

    // Validar título
    if (!formData.title || formData.title.trim().length < 3) {
      newErrors.title = 'Título deve ter no mínimo 3 caracteres';
    }

    // Validar categoria
    if (!formData.category) {
      newErrors.category = 'Selecione uma categoria';
    }

    // Validar condição
    if (!formData.condition) {
      newErrors.condition = 'Selecione a condição do produto';
    }

    // Validar preço
    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Informe um preço válido';
    }

    // Validar descrição
    if (!formData.description || formData.description.trim().length < 10) {
      newErrors.description = 'Descrição deve ter no mínimo 10 caracteres';
    }

    // Validar WhatsApp se habilitado
    if (formData.enableWhatsapp && !formData.contact_whatsapp) {
      newErrors.contact_whatsapp = 'Informe seu WhatsApp';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      // Scroll para o primeiro erro
      const firstError = document.querySelector('.text-red-600');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const formDataToSend = new FormData();
      
      // Adicionar imagens
      images.forEach((img, index) => {
        formDataToSend.append('images', img.file);
      });

      // Adicionar dados do formulário
      // IMPORTANTE: FormData sempre envia strings, o backend converte automaticamente
      formDataToSend.append('title', formData.title.trim());
      formDataToSend.append('category', formData.category);
      formDataToSend.append('condition', formData.condition);
      formDataToSend.append('price', parseFloat(formData.price).toString()); // Garantir que é número
      formDataToSend.append('description', formData.description.trim());
      formDataToSend.append('contact_internal', formData.contact_internal ? 'true' : 'false'); // Converter boolean para string
      
      if (formData.enableWhatsapp && formData.contact_whatsapp) {
        formDataToSend.append('contact_whatsapp', formData.contact_whatsapp.trim());
      }

      const authHeader = AuthService.getAuthorizationHeader();
      if (!authHeader) {
        navigate('/login');
        return;
      }

      // Debug: Log dos dados sendo enviados (apenas em desenvolvimento)
      if (import.meta.env.DEV) {
        console.log('🔧 Criando produto:', {
          endpoint: ENDPOINTS.ITEMS,
          hasToken: !!authHeader,
          imagesCount: images.length,
          formData: {
            title: formData.title,
            category: formData.category,
            condition: formData.condition,
            price: formData.price,
            contact_internal: formData.contact_internal,
          }
        });
      }

      const response = await fetch(ENDPOINTS.ITEMS, {
        method: 'POST',
        headers: {
          'Authorization': authHeader,
          // NÃO definir Content-Type - o browser define automaticamente com boundary para FormData
        },
        body: formDataToSend,
      });

      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
        } catch (e) {
          errorData = { detail: `Erro HTTP ${response.status}: ${response.statusText}` };
        }
        
        console.error('❌ Erro ao criar anúncio:', {
          status: response.status,
          statusText: response.statusText,
          error: errorData
        });
        
        throw new Error(errorData.detail || `Erro ao criar anúncio (${response.status})`);
      }

      const result = await response.json();
      
      // Disparar atualização na home
      triggerRefresh();
      
      // Mostrar sucesso
      setSuccess(true);
      
      // Redirecionar após 2 segundos
      setTimeout(() => {
        navigate(`/OLXique/produto/${result.id}`);
      }, 2000);

    } catch (error) {
      console.error('Erro ao criar anúncio:', error);
      setErrors({
        submit: error.message || 'Erro ao criar anúncio. Tente novamente.'
      });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Anúncio publicado!
          </h2>
          <p className="text-gray-600 mb-4">
            Seu anúncio foi publicado com sucesso e já está visível para todos os moradores.
          </p>
          <div className="animate-spin w-6 h-6 border-2 border-[#FF5400] border-t-transparent rounded-full mx-auto"></div>
          <p className="text-sm text-gray-500 mt-2">
            Redirecionando...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              to="/OLXique" 
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </Link>
            
            <div className="flex items-center gap-2">
              <img src="/olxique/olxique-icon.png" alt="OLXique" className="h-8 w-8" />
              <h1 className="text-xl font-bold text-[#FF5400]">Criar Anúncio</h1>
            </div>

            <div className="w-20"></div> {/* Spacer para centralizar */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Card de Fotos */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              📸 Fotos do Produto
            </h2>
            <ImageUploader
              images={images}
              onChange={setImages}
              maxImages={8}
              maxSizeMB={5}
            />
            {errors.images && (
              <p className="text-sm text-red-600 mt-2">{errors.images}</p>
            )}
          </div>

          {/* Card de Informações */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              📝 Informações do Produto
            </h2>
            <AdForm
              formData={formData}
              onChange={setFormData}
              errors={errors}
            />
          </div>

          {/* Error geral */}
          {errors.submit && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-600">{errors.submit}</p>
            </div>
          )}

          {/* Botões de Ação */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => navigate('/OLXique')}
                disabled={loading}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Cancelar
              </button>
              
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-[#FF5400] text-white font-medium rounded-lg hover:bg-[#E04900] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Publicando...
                  </>
                ) : (
                  'Publicar Anúncio'
                )}
              </button>
            </div>
            
            <p className="text-xs text-gray-500 text-center mt-4">
              Ao publicar, você concorda com os termos de uso do OLXique
            </p>
          </div>
        </form>
      </main>
    </div>
  );
}

