import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as api from './api';
import { DEFAULT_MENUS_PER_DAY } from './data/menus';

const CartContext = createContext();

export const useAppStore = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  // ============ Global States ============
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
  const [orders, setOrders] = useState([]);
  const [menuData, setMenuData] = useState(() => {
    const saved = localStorage.getItem('rasa-malang-menus');
    return saved ? JSON.parse(saved) : DEFAULT_MENUS_PER_DAY;
  });
  const [riceboxOptions, setRiceboxOptions] = useState(() => {
    const saved = localStorage.getItem('rasa-malang-ricebox');
    return saved ? JSON.parse(saved) : null;
  });
  const [specialMenus, setSpecialMenus] = useState(() => {
    const saved = localStorage.getItem('rasa-malang-special-menus');
    return saved ? JSON.parse(saved) : {};
  });
  const [isApiConnected, setIsApiConnected] = useState(false);

  // ============ UI States ============
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [modalItem, setModalItem] = useState(null);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCustomBoxOpen, setIsCustomBoxOpen] = useState(false);

  // ============ Fetch data from API on mount ============
  const fetchMenus = useCallback(async () => {
    try {
      const data = await api.getMenus();
      setMenuData(data);
      localStorage.setItem('rasa-malang-menus', JSON.stringify(data));
      setIsApiConnected(true);
    } catch {
      console.warn('⚠️ API tidak tersedia, menggunakan data lokal.');
      setIsApiConnected(false);
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    try {
      const data = await api.getOrders();
      setOrders(data);
    } catch {
      // Fallback to localStorage
      const saved = localStorage.getItem('rasa-malang-orders');
      if (saved) setOrders(JSON.parse(saved));
    }
  }, []);

  const fetchRiceboxOptions = useCallback(async () => {
    try {
      const data = await api.getRiceboxOptions();
      setRiceboxOptions(data);
      localStorage.setItem('rasa-malang-ricebox', JSON.stringify(data));
    } catch {
      // Keep local state from localStorage init
    }
  }, []);

  useEffect(() => {
    fetchMenus();
    fetchOrders();
    fetchRiceboxOptions();
  }, [fetchMenus, fetchOrders, fetchRiceboxOptions]);

  // ============ Persistence (localStorage as fallback) ============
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

  useEffect(() => {
    localStorage.setItem('rasa-malang-menus', JSON.stringify(menuData));
  }, [menuData]);

  useEffect(() => {
    if (riceboxOptions) {
      localStorage.setItem('rasa-malang-ricebox', JSON.stringify(riceboxOptions));
    }
  }, [riceboxOptions]);

  useEffect(() => {
    localStorage.setItem('rasa-malang-special-menus', JSON.stringify(specialMenus));
  }, [specialMenus]);

  // ============ ONGKIR LOGIC: per tanggal pengiriman unik ============
  const SHIPPING_PER_DAY = 10000; // Rp 10.000 per hari pengiriman

  const getUniqueDeliveryDates = (items) => {
    const dates = new Set(items.map(i => i.selectedDate).filter(Boolean));
    return dates.size;
  };

  const calculateShipping = (items) => {
    const uniqueDays = getUniqueDeliveryDates(items);
    return uniqueDays * SHIPPING_PER_DAY;
  };

  // ============ Cart Actions ============
  const addToCart = (item) => {
    setCartItems(prev => [...prev, { ...item, id: Date.now() }]);
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // ============ Likes ============
  const toggleLike = (imageId) => {
    setLikes(prev => ({ ...prev, [imageId]: !prev[imageId] }));
  };

  // ============ Profile ============
  const saveProfile = (profile) => {
    setUserProfile(profile);
  };

  // ============ Customizer Modal ============
  const openCustomizer = (item) => {
    setModalItem(item);
  };

  const closeCustomizer = () => {
    setModalItem(null);
  };

  // ============ Orders (FIX Bug #3: no duplicate ID) ============
  const addOrder = async (order) => {
    // order already has an 'id' from Cart.jsx, we use it directly
    const newOrder = {
      ...order,
      date: new Date().toISOString()
    };

    // Try to save to API first
    if (isApiConnected) {
      try {
        await api.createOrder({
          id: newOrder.id,
          items: newOrder.items,
          totalPrice: newOrder.totalPrice,
          shippingFee: newOrder.shippingFee || 0,
          customerInfo: newOrder.customerInfo,
          status: newOrder.status
        });
      } catch (err) {
        console.error('Failed to save order to API:', err);
      }
    }

    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = async (orderId, status) => {
    if (isApiConnected) {
      try {
        await api.updateOrderStatus(orderId, status);
      } catch (err) {
        console.error('Failed to update order status:', err);
      }
    }
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  // ============ Menu Management (Admin) ============
  const updateMenuInfo = async (dayIndex, pkgIndex, newName, newPrice) => {
    const menuId = menuData[dayIndex]?.[pkgIndex]?.id;
    
    if (isApiConnected && menuId) {
      try {
        await api.updateMenu(menuId, {
          name: newName,
          basePrice: Number(newPrice),
          image: menuData[dayIndex][pkgIndex].image
        });
      } catch (err) {
        console.error('Failed to update menu:', err);
      }
    }

    setMenuData(prev => {
      const newData = [...prev];
      const newDay = [...newData[dayIndex]];
      newDay[pkgIndex] = {
        ...newDay[pkgIndex],
        name: newName,
        basePrice: Number(newPrice)
      };
      newData[dayIndex] = newDay;
      return newData;
    });
  };

  const addNewMenu = async (dayIndex, menuInfo) => {
    if (isApiConnected) {
      try {
        const result = await api.createMenu({
          dayIndex,
          name: menuInfo.name,
          basePrice: menuInfo.basePrice,
          image: menuInfo.image || '/images/menu_img_1.jpg',
          defaultItems: menuInfo.defaultItems,
          addons: menuInfo.addons
        });
        // Refresh from server to get the new ID
        await fetchMenus();
        return result;
      } catch (err) {
        console.error('Failed to add menu:', err);
      }
    }

    // Local fallback
    setMenuData(prev => {
      const newData = [...prev];
      const newDay = [...newData[dayIndex]];
      newDay.push({
        id: 'local_' + Date.now(),
        ...menuInfo
      });
      newData[dayIndex] = newDay;
      return newData;
    });
  };

  const removeMenu = async (dayIndex, pkgIndex) => {
    const menuId = menuData[dayIndex]?.[pkgIndex]?.id;

    if (isApiConnected && menuId) {
      try {
        await api.deleteMenu(menuId);
      } catch (err) {
        console.error('Failed to delete menu:', err);
      }
    }

    setMenuData(prev => {
      const newData = [...prev];
      const newDay = [...newData[dayIndex]];
      newDay.splice(pkgIndex, 1);
      newData[dayIndex] = newDay;
      return newData;
    });
  };

  // ============ Ricebox Management (Admin) ============
  const addRiceboxOption = async (category, name, price) => {
    if (isApiConnected) {
      try {
        await api.createRiceboxOption({ category, name, price });
        await fetchRiceboxOptions();
        return;
      } catch (err) {
        console.error('Failed to add ricebox option:', err);
      }
    }
    // Local fallback
    setRiceboxOptions(prev => {
      if (!prev) return prev;
      const updated = { ...prev };
      updated[category] = [...(updated[category] || []), { id: 'local_' + Date.now(), name, price }];
      return updated;
    });
  };

  const removeRiceboxOption = async (category, id) => {
    try {
      await api.deleteRiceboxOption(id);
      fetchRiceboxOptions();
    } catch {
      setRiceboxOptions(prev => {
        if (!prev) return prev;
        const newOpts = { ...prev };
        newOpts[category] = newOpts[category].filter(item => item.id !== id);
        return newOpts;
      });
    }
  };

  // ============ Special Menus (Bulanan) ============
  const addSpecialMenu = (dateStr, menuInfo) => {
    setSpecialMenus(prev => {
      const existing = prev[dateStr] || [];
      return {
        ...prev,
        [dateStr]: [...existing, menuInfo]
      };
    });
  };

  const updateSpecialMenu = (dateStr, menuId, menuInfo) => {
    setSpecialMenus(prev => {
      const existing = prev[dateStr] || [];
      const updatedList = existing.map(m => m.id === menuId ? { ...m, ...menuInfo } : m);
      return {
        ...prev,
        [dateStr]: updatedList
      };
    });
  };

  const removeSpecialMenu = (dateStr, menuId) => {
    setSpecialMenus(prev => {
      const existing = prev[dateStr] || [];
      const filtered = existing.filter(m => m.id !== menuId);
      const next = { ...prev };
      if (filtered.length === 0) {
        delete next[dateStr];
      } else {
        next[dateStr] = filtered;
      }
      return next;
    });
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
      isCustomBoxOpen, setIsCustomBoxOpen,
      menuData, updateMenuInfo, addNewMenu, removeMenu,
      riceboxOptions, addRiceboxOption, removeRiceboxOption,
      specialMenus, addSpecialMenu, removeSpecialMenu, updateSpecialMenu,
      calculateShipping, SHIPPING_PER_DAY,
      isApiConnected, fetchMenus, fetchRiceboxOptions
    }}>
      {children}
    </CartContext.Provider>
  );
};
