import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { MenuItem } from './components/MenuItem';
import { Cart } from './components/Cart';
import { CustomizationModal } from './components/CustomizationModal';
import { PaymentModal } from './components/PaymentModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { AccountModal } from './components/AccountModal';
import { MapModal } from './components/MapModal';
import * as api from './services/apiService';
import type { Product, CartItem, SelectedCustomization, Order, User, Reward } from './types';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [orderHistory, setOrderHistory] = useState<Order[]>([]);
  const [rewards, setRewards] = useState<Reward>({ type: 'burger', count: 0, goal: 5 });
  
  const [error, setError] = useState<string | null>(null);
  
  // Modal states
  const [customizationModalProduct, setCustomizationModalProduct] = useState<Product | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isOrderSuccessModalOpen, setIsOrderSuccessModalOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  const [lastOrderId, setLastOrderId] = useState('');
  
  const calculateRewards = useCallback((orders: Order[]) => {
      const burgerCount = orders
          .flatMap(o => o.items)
          .filter(i => i.category === 'Burger')
          .reduce((sum, i) => sum + i.quantity, 0);
      setRewards(prev => ({ ...prev, count: burgerCount % prev.goal }));
  }, []);

  const fetchSessionData = useCallback(async () => {
    try {
        const { user, orders } = await api.getMe();
        setCurrentUser(user);
        setOrderHistory(orders);
        calculateRewards(orders);
    } catch (err) {
        console.error("No active session:", err);
        setCurrentUser(null);
        setOrderHistory([]);
        setRewards({ type: 'burger', count: 0, goal: 5 });
    }
  }, [calculateRewards]);
  
  useEffect(() => {
    const initializeApp = async () => {
      try {
        const menu = await api.fetchMenu();
        setProducts(menu);
        await fetchSessionData();
      } catch (err) {
        setError("Failed to load menu. Please try refreshing the page.");
        console.error(err);
      }
    };
    initializeApp();
    
    if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
      Notification.requestPermission();
    }
  }, [fetchSessionData]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.customizedPrice * item.quantity, 0).toFixed(2);
  }, [cartItems]);

  const handleAddToCartRequest = (product: Product) => {
    if (product.customizationOptions && product.customizationOptions.options.length > 0) {
      setCustomizationModalProduct(product);
    } else {
      handleAddToCart(product, []);
    }
  };

  const handleAddToCart = useCallback((product: Product, customizations: SelectedCustomization[]) => {
    setCartItems(prevItems => {
      const customizationKey = customizations.map(c => c.id).sort().join('-');
      const instanceId = `${product.id}_${customizationKey}`;
      const existingItemIndex = prevItems.findIndex(item => item.instanceId === instanceId);
      const customizedPrice = product.price + customizations.reduce((sum, opt) => sum + opt.price, 0);

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += 1;
        return newItems;
      } else {
        const newItem: CartItem = { ...product, instanceId, quantity: 1, customizations, customizedPrice };
        return [...prevItems, newItem];
      }
    });
    setCustomizationModalProduct(null);
  }, []);

  const handleUpdateQuantity = useCallback((instanceId: string, newQuantity: number) => {
    setCartItems(prevItems => {
      if (newQuantity <= 0) return prevItems.filter(item => item.instanceId !== instanceId);
      return prevItems.map(item => item.instanceId === instanceId ? { ...item, quantity: newQuantity } : item);
    });
  }, []);

  const handlePlaceOrder = useCallback(() => {
    if (cartItems.length > 0) setIsPaymentModalOpen(true);
  }, [cartItems.length]);

  const handleConfirmPayment = async () => {
    if (!currentUser) return;
    try {
        const newOrder = await api.createOrder({ items: cartItems, total: cartTotal });
        setLastOrderId(newOrder.id);
        const updatedHistory = [newOrder, ...orderHistory];
        setOrderHistory(updatedHistory);
        calculateRewards(updatedHistory);
        setCartItems([]);
        setIsPaymentModalOpen(false);
        setIsOrderSuccessModalOpen(true);
    } catch (err) {
        console.error("Order failed:", err);
        throw err; // Re-throw for the modal to handle
    }
  };
  
  const handleAuthSuccess = useCallback((user: User, orders: Order[]) => {
      setCurrentUser(user);
      setOrderHistory(orders);
      calculateRewards(orders);
      setIsAccountModalOpen(false);
  }, [calculateRewards]);

  const handleRegister = async (user: User) => {
    try {
        const { user: registeredUser, orders } = await api.register(user);
        handleAuthSuccess(registeredUser, orders);
    } catch(err) {
        console.error("Registration failed:", err);
        throw err;
    }
  };

  const handleLogin = async (email: string, password?: string) => {
    try {
        const { user: loggedInUser, orders } = await api.login(email, password);
        handleAuthSuccess(loggedInUser, orders);
    } catch(err) {
        console.error("Login failed:", err);
        throw err;
    }
  };
  
  const handleUpdateProfile = async (updatedUser: User) => {
    try {
        const savedUser = await api.updateProfile(updatedUser);
        setCurrentUser(savedUser);
    } catch(err) {
        console.error("Update failed:", err);
        throw err;
    }
  };

  const handleLogout = useCallback(async () => {
    try {
        await api.logout();
    } catch (err) {
        console.error("Logout failed:", err);
    } finally {
        // Always clear frontend state to ensure logout
        setCurrentUser(null);
        setOrderHistory([]);
        setRewards({ type: 'burger', count: 0, goal: 5 });
        setIsAccountModalOpen(false);
    }
  }, []);

  const menuCategories = useMemo(() => {
    return Object.entries(products.reduce((acc, item) => {
      (acc[item.category] = acc[item.category] || []).push(item);
      return acc;
    }, {} as Record<string, Product[]>));
  }, [products]);
  
  const getItemQuantity = (productId: string) => {
    return cartItems.filter(item => item.id === productId).reduce((sum, item) => sum + item.quantity, 0);
  }
  
  if (error) {
     return <div className="flex items-center justify-center min-h-screen bg-red-50 text-red-700">{error}</div>;
  }

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <Header 
        user={currentUser}
        onShowAccount={() => setIsAccountModalOpen(true)}
        onFindTruck={() => setIsMapModalOpen(true)}
      />
      
      <div className={`fixed bottom-0 left-0 right-0 z-20 transition-transform duration-500 ease-in-out ${cartItems.length > 0 ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="container mx-auto p-4">
             <Cart 
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onPlaceOrder={handlePlaceOrder}
              total={cartTotal}
              menu={products}
            />
        </div>
      </div>
      
      <main className="container mx-auto p-4 lg:p-8" style={{ paddingBottom: cartItems.length > 0 ? '200px' : '32px' }}>
          {menuCategories.map(([category, items]) => (
            <section key={category} className="mb-12">
              <h2 className="text-3xl font-extrabold text-slate-800 mb-6 border-b-4 border-orange-500 pb-2">{category}s</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {items.map(product => (
                  <MenuItem
                    key={product.id}
                    product={product}
                    onAddToCart={() => handleAddToCartRequest(product)}
                    quantity={getItemQuantity(product.id)}
                    onUpdateQuantity={(newQuantity) => {
                      const currentQuantity = getItemQuantity(product.id);
                      if (newQuantity > currentQuantity) {
                          handleAddToCartRequest(product);
                      } else {
                          const itemsOfProduct = cartItems.filter(item => item.id === product.id);
                          const lastItemInstance = itemsOfProduct.length > 0 ? itemsOfProduct[itemsOfProduct.length - 1] : null;
                          if (lastItemInstance) {
                            handleUpdateQuantity(lastItemInstance.instanceId, lastItemInstance.quantity - 1);
                          }
                      }
                    }}
                  />
                ))}
              </div>
            </section>
          ))}
      </main>

      {customizationModalProduct && (
        <CustomizationModal
          isOpen={!!customizationModalProduct}
          onClose={() => setCustomizationModalProduct(null)}
          product={customizationModalProduct}
          onAddToCart={handleAddToCart}
        />
      )}

      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onConfirm={handleConfirmPayment}
        total={cartTotal}
        isLoggedIn={!!currentUser}
      />
      
      <OrderSuccessModal 
        isOpen={isOrderSuccessModalOpen}
        onClose={() => setIsOrderSuccessModalOpen(false)}
        orderId={lastOrderId}
      />
      
      <AccountModal
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        user={currentUser}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={handleLogout}
        onUpdateProfile={handleUpdateProfile}
        orderHistory={orderHistory}
        rewards={rewards}
      />

      <MapModal 
        isOpen={isMapModalOpen}
        onClose={() => setIsMapModalOpen(false)}
      />

    </div>
  );
};

export default App;