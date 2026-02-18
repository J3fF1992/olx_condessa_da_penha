// src/components/olxique/components/ImageUploader.jsx
import React, { useState, useCallback } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

/**
 * ImageUploader - Componente para upload de múltiplas imagens com drag & drop
 * @param {Array} images - Array de imagens selecionadas
 * @param {Function} onChange - Callback quando imagens mudam
 * @param {Number} maxImages - Máximo de imagens permitidas (padrão: 8)
 * @param {Number} maxSizeMB - Tamanho máximo por imagem em MB (padrão: 5)
 */
export default function ImageUploader({ 
  images = [], 
  onChange, 
  maxImages = 8, 
  maxSizeMB = 5 
}) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');

  const validateFile = (file) => {
    // Validar tipo
    if (!file.type.startsWith('image/')) {
      return 'Arquivo deve ser uma imagem';
    }

    // Validar tamanho
    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > maxSizeMB) {
      return `Imagem muito grande (máx: ${maxSizeMB}MB)`;
    }

    return null;
  };

  const handleFiles = (files) => {
    setError('');

    // Verificar quantidade
    if (images.length + files.length > maxImages) {
      setError(`Máximo de ${maxImages} imagens permitidas`);
      return;
    }

    const newImages = [];
    const errors = [];

    Array.from(files).forEach((file) => {
      const validationError = validateFile(file);
      if (validationError) {
        errors.push(`${file.name}: ${validationError}`);
      } else {
        // Criar preview
        const reader = new FileReader();
        reader.onload = (e) => {
          newImages.push({
            file,
            preview: e.target.result,
            name: file.name
          });

          // Atualizar apenas quando todas as imagens foram processadas
          if (newImages.length === files.length - errors.length) {
            onChange([...images, ...newImages]);
          }
        };
        reader.readAsDataURL(file);
      }
    });

    if (errors.length > 0) {
      setError(errors.join('; '));
    }
  };

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  }, [images]);

  const handleChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const removeImage = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    onChange(newImages);
    setError('');
  };

  const canAddMore = images.length < maxImages;

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      {canAddMore && (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-lg p-8 text-center transition-colors
            ${dragActive 
              ? 'border-[#FF5400] bg-orange-50' 
              : 'border-gray-300 hover:border-[#FF5400] hover:bg-gray-50'
            }
          `}
        >
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/jpg"
            onChange={handleChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 bg-orange-100 rounded-full">
              <Upload className="w-8 h-8 text-[#FF5400]" />
            </div>
            
            <div>
              <p className="text-lg font-medium text-gray-700">
                Arraste fotos ou clique para selecionar
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {images.length > 0 
                  ? `${images.length} de ${maxImages} fotos adicionadas` 
                  : `Adicione até ${maxImages} fotos (máx ${maxSizeMB}MB cada)`
                }
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-400">
              <ImageIcon className="w-4 h-4" />
              <span>JPG, JPEG ou PNG</span>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Image Previews */}
      {images.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">
            Fotos adicionadas ({images.length}/{maxImages})
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((img, index) => (
              <div
                key={index}
                className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200 bg-gray-50"
              >
                <img
                  src={img.preview}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Badge da primeira imagem */}
                {index === 0 && (
                  <div className="absolute top-2 left-2 px-2 py-1 bg-[#FF5400] text-white text-xs font-medium rounded">
                    Principal
                  </div>
                )}

                {/* Botão remover */}
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  title="Remover imagem"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Overlay hover */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 italic">
            💡 Dica: A primeira imagem será a foto principal do anúncio
          </p>
        </div>
      )}

      {/* Instructions */}
      {images.length === 0 && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800 font-medium mb-2">
            📸 Dicas para boas fotos:
          </p>
          <ul className="text-xs text-blue-700 space-y-1 list-disc list-inside">
            <li>Use boa iluminação natural</li>
            <li>Mostre o produto de vários ângulos</li>
            <li>Inclua detalhes importantes</li>
            <li>Evite fotos escuras ou tremidas</li>
          </ul>
        </div>
      )}
    </div>
  );
}

