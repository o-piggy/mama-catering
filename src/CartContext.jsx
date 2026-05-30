import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useAppStore = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  // Global States
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('rasa-malang-cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [likes, setLikes] = useState(() => {
    const saved = localStorage.getItem('rasa-malang-likes');
    return saved ? JSON.parse(saved) : {};
  });
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('rasa-malang-profile');
    return saved ? JSON.parse(saved) : { name: '', whatsapp: '' };
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('rasa-malang-orders');
    return saved ? JSON.parse(saved) : [];
  });

  // UI States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [modalItem, setModalItem] = useState(null); // the item currently being customized
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCustomBoxOpen, setIsCustomBoxOpen] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('rasa-malang-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('rasa-malang-likes', JSON.stringify(likes));
  }, [likes]);

  useEffect(() => {
    localStorage.setItem('rasa-malang-profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('rasa-malang-orders', JSON.stringify(orders));
  }, [orders]);

  // Actions
  const addToCart = (item) => {
    setCartItems([...cartItems, { ...item, id: Date.now() }]);
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleLike = (imageId) => {
    setLikes(prev => ({
      ...prev,
      [imageId]: !prev[imageId]
    }));
  };

  const saveProfile = (profile) => {
    setUserProfile(profile);
  };

  const openCustomizer = (item) => {
    setModalItem(item);
  };

  const closeCustomizer = () => {
    setModalItem(null);
  };

  const addOrder = (order) => {
    setOrders([{ ...order, id: 'ORD-' + Math.floor(Math.random() * 1000000), date: new Date().toISOString() }, ...orders]);
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
  };

  return (
    <CartContext.Provider value={{
      cartItems, addToCart, removeFromCart, clearCart,
      isCartOpen, setIsCartOpen,
      modalItem, openCustomizer, closeCustomizer,
      likes, toggleLike,
      userProfile, saveProfile,
      orders, addOrder, updateOrderStatus,
      isOrdersOpen, setIsOrdersOpen,
      isProfileOpen, setIsProfileOpen,
      isCustomBoxOpen, setIsCustomBoxOpen
    }}>
      {children}
    </CartContext.Provider>
  );
};
