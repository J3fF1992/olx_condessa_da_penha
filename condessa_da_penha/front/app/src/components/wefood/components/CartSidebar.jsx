// src/components/wefood/components/CartSidebar.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../../../contexts/CartContext';

export default function CartSidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeItem, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    if (cart.items.length === 0) return;
    
    onClose();
    navigate('/WeFood/checkout');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-[#EA1D2C]" />
            <h2 className="text-xl font-bold text-gray-900">Seu Pedido</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        {cart.items.length === 0 ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="w-20 h-20 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Carrinho vazio
            </h3>
            <p className="text-gray-600 mb-6">
              Adicione itens do cardápio para fazer seu pedido
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-[#EA1D2C] text-white font-medium rounded-lg hover:bg-[#D01827] transition-colors"
            >
              Ver Cardápio
            </button>
          </div>
        ) : (
          <>
            {/* Restaurant Name */}
            {cart.restaurant && (
              <div className="p-4 bg-gray-50 border-b border-gray-200">
                <p className="text-sm text-gray-600">Pedido de:</p>
                <p className="font-semibold text-gray-900">{cart.restaurant.name}</p>
              </div>
            )}

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.items.map((item, index) => (
                <div key={`${item.id}-${index}`} className="bg-white border border-gray-200 rounded-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{item.name}</h4>
                      {item.notes && (
                        <p className="text-xs text-gray-600 mt-1">Obs: {item.notes}</p>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.notes)}
                      className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                      title="Remover"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity Control */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.notes, item.quantity - 1)}
                        className="p-1 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.notes, item.quantity + 1)}
                        className="p-1 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Price */}
                    <p className="font-bold text-[#EA1D2C]">
                      R$ {item.subtotal.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="p-4 border-t border-gray-200 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>R$ {cart.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Taxa de entrega</span>
                <span className="text-[#EA1D2C] font-semibold">
                  {cart.deliveryFee === 0 ? 'Grátis' : `R$ ${cart.deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t border-gray-200">
                <span>Total</span>
                <span>R$ {cart.total.toFixed(2)}</span>
              </div>

              {/* Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-3 bg-[#EA1D2C] text-white font-bold rounded-lg hover:bg-[#D01827] transition-colors disabled:opacity-50"
                >
                  {isCheckingOut ? 'Processando...' : 'Finalizar Pedido'}
                </button>
                <button
                  onClick={clearCart}
                  className="w-full py-2 text-gray-600 hover:text-red-600 font-medium transition-colors"
                >
                  Limpar Carrinho
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

