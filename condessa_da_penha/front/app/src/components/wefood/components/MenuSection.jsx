// src/components/wefood/components/MenuSection.jsx
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../../../contexts/CartContext';

function MenuItem({ item, restaurant, onAdd }) {
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    onAdd(item, quantity, notes);
    setShowNotes(false);
    setNotes('');
    setQuantity(1);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex gap-4">
        {/* Image */}
        {item.image && (
          <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
          {item.description && (
            <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>
          )}
          <p className="text-lg font-bold text-[#EA1D2C]">
            R$ {item.price.toFixed(2)}
          </p>
        </div>

        {/* Add Button */}
        <button
          onClick={() => setShowNotes(true)}
          disabled={!item.is_available}
          className="flex-shrink-0 p-2 bg-[#EA1D2C] text-white rounded-full hover:bg-[#D01827] transition-colors disabled:opacity-50 disabled:cursor-not-allowed self-start"
          title={item.is_available ? 'Adicionar' : 'Indisponível'}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Notes Modal (Simple) */}
      {showNotes && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">{item.name}</h3>
            
            {/* Quantity */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantidade
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 font-semibold"
                >
                  -
                </button>
                <span className="text-xl font-bold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 font-semibold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Notes */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Observações (opcional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: sem cebola"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EA1D2C]"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowNotes(false);
                  setNotes('');
                  setQuantity(1);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleAdd}
                className="flex-1 px-4 py-2 bg-[#EA1D2C] text-white rounded-lg hover:bg-[#D01827] transition-colors font-semibold"
              >
                Adicionar R$ {(item.price * quantity).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MenuSection({ section, restaurant }) {
  const { addItem } = useCart();

  const handleAddItem = (item, quantity, notes) => {
    addItem(restaurant, item, quantity, notes);
  };

  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-[#EA1D2C]">
        {section.name}
      </h3>
      <div className="space-y-3">
        {section.items.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            restaurant={restaurant}
            onAdd={handleAddItem}
          />
        ))}
      </div>
    </div>
  );
}

