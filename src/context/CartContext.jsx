import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext();

const CART_STORAGE_KEY = 'pjm_cart_v1';
const WISHLIST_STORAGE_KEY = 'pjm_wishlist_v1';

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => readStorage(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_STORAGE_KEY, []));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = useCallback(
    (product, qtyToAdd = 1) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + qtyToAdd } : item
          );
        }
        return [...prev, { ...product, qty: qtyToAdd }];
      });
      showToast(`${product.name} कार्ट में जोड़ा गया`);
    },
    [showToast]
  );

  const updateQty = useCallback((id, qty) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  }, []);

  const removeFromCart = useCallback(
    (id) => {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      showToast('सामग्री कार्ट से हटाई गई', 'info');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.some((item) => item.id === product.id);
        if (exists) {
          showToast('पसंद से हटाया गया', 'info');
          return prev.filter((item) => item.id !== product.id);
        }
        showToast('पसंद सूची में जोड़ा गया ❤️');
        return [...prev, product];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (id) => wishlist.some((item) => item.id === id),
    [wishlist]
  );

  const totalItems = cartItems.reduce((sum, item) => sum + (item.qty || 1), 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (item.qty || 1),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
        wishlist,
        toggleWishlist,
        isWishlisted,
        toast,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div
          key={toast.id}
          className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[100] animate-toast-in pointer-events-none px-4 w-full max-w-sm flex justify-center"
        >
          <div
            className={`px-4 py-2.5 rounded-full shadow-xl text-sm font-medium flex items-center gap-2 border ${
              toast.type === 'info'
                ? 'bg-[#1E2952] text-white border-[#D49B27]/40'
                : 'bg-[#7C1D1D] text-white border-[#F6D57A]/60'
            }`}
          >
            <span>{toast.type === 'info' ? 'ℹ️' : '✅'}</span>
            <span className="truncate">{toast.message}</span>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
};
