// src/contexts/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    // Carregar do localStorage
    const saved = localStorage.getItem('wefood_cart');
    return saved ? JSON.parse(saved) : {
      restaurant: null,
      items: [],
      subtotal: 0,
      deliveryFee: 0,
      total: 0
    };
  });

  // Salvar no localStorage quando mudar
  useEffect(() => {
    localStorage.setItem('wefood_cart', JSON.stringify(cart));
  }, [cart]);

  const addItem = (restaurant, item, quantity = 1, notes = '') => {
    setCart(prev => {
      // Se é um restaurante diferente, limpar carrinho
      if (prev.restaurant && prev.restaurant.id !== restaurant.id) {
        if (!confirm(`Você tem itens de ${prev.restaurant.name}. Deseja limpar o carrinho e adicionar itens de ${restaurant.name}?`)) {
          return prev;
        }
        // Limpar e adicionar novo
        const newCart = {
          restaurant,
          items: [{
            ...item,
            quantity,
            notes,
            subtotal: item.price * quantity
          }],
          subtotal: item.price * quantity,
          deliveryFee: restaurant.delivery_fee,
          total: item.price * quantity + restaurant.delivery_fee
        };
        return newCart;
      }

      // Verificar se item já existe
      const existingIndex = prev.items.findIndex(i => i.id === item.id && i.notes === notes);
      let newItems;

      if (existingIndex >= 0) {
        // Atualizar quantidade
        newItems = [...prev.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + quantity,
          subtotal: (newItems[existingIndex].quantity + quantity) * item.price
        };
      } else {
        // Adicionar novo item
        newItems = [...prev.items, {
          ...item,
          quantity,
          notes,
          subtotal: item.price * quantity
        }];
      }

      // Calcular novos totais
      const subtotal = newItems.reduce((sum, i) => sum + i.subtotal, 0);
      const deliveryFee = restaurant.delivery_fee;
      const total = subtotal + deliveryFee;

      return {
        restaurant,
        items: newItems,
        subtotal,
        deliveryFee,
        total
      };
    });
  };

  const removeItem = (itemId, notes = '') => {
    setCart(prev => {
      const newItems = prev.items.filter(i => !(i.id === itemId && i.notes === notes));
      
      if (newItems.length === 0) {
        return {
          restaurant: null,
          items: [],
          subtotal: 0,
          deliveryFee: 0,
          total: 0
        };
      }

      const subtotal = newItems.reduce((sum, i) => sum + i.subtotal, 0);
      const total = subtotal + prev.deliveryFee;

      return {
        ...prev,
        items: newItems,
        subtotal,
        total
      };
    });
  };

  const updateQuantity = (itemId, notes, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(itemId, notes);
      return;
    }

    setCart(prev => {
      const newItems = prev.items.map(item => {
        if (item.id === itemId && item.notes === notes) {
          return {
            ...item,
            quantity: newQuantity,
            subtotal: item.price * newQuantity
          };
        }
        return item;
      });

      const subtotal = newItems.reduce((sum, i) => sum + i.subtotal, 0);
      const total = subtotal + prev.deliveryFee;

      return {
        ...prev,
        items: newItems,
        subtotal,
        total
      };
    });
  };

  const clearCart = () => {
    setCart({
      restaurant: null,
      items: [],
      subtotal: 0,
      deliveryFee: 0,
      total: 0
    });
  };

  const getItemCount = () => {
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getItemCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}

