import React, { createContext, useState, useEffect } from 'react';
import { PRODUCTS, CATEGORIES, STORE_SETTINGS } from '../data/products';
import confetti from 'canvas-confetti';

export const ShopContext = createContext(null);

export const ShopProvider = ({ children }) => {
  // Theme state: default to 'dark' or stored preference
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('vogue_theme') || 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('vogue_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-low', 'price-high', 'rating'

  // Modal & Drawer states
  const [selectedProductModal, setSelectedProductModal] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [singleItemCheckout, setSingleItemCheckout] = useState(null);

  // Cart state (stored in localStorage)
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('vogue_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Wishlist state (stored in localStorage)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('vogue_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Toast notification alert state
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('vogue_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('vogue_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Cart Handlers
  const addToCart = (product, size = null, color = null, quantity = 1) => {
    const chosenSize = size || product.sizes?.[0] || 'Standard';
    const chosenColor = color || product.colors?.[0] || 'Default';
    const cartItemId = `${product.id}-${chosenSize}-${chosenColor}`;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            cartItemId,
            productId: product.id,
            product,
            size: chosenSize,
            color: chosenColor,
            quantity,
            price: product.price,
          },
        ];
      }
    });

    showToast(`Added "${product.name}" to cart!`);
  };

  const updateCartQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const removeFromCart = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    showToast('Item removed from cart');
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Wishlist Handlers
  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to wishlist ❤️');
        return [...prev, productId];
      }
    });
  };

  // Filtered Products Computation
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  // Calculate Subtotal & Shipping
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const isFreeShipping = cartSubtotal >= STORE_SETTINGS.freeShippingMinAmount || cartSubtotal === 0;
  const shippingFee = isFreeShipping ? 0 : 99;
  const cartTotal = cartSubtotal + (cartSubtotal > 0 ? shippingFee : 0);

  // Instant WhatsApp Order Generator
  const sendWhatsAppOrder = ({ customerDetails, itemsToOrder }) => {
    const items = itemsToOrder || cartItems;
    if (items.length === 0) return;

    let sub = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = sub >= STORE_SETTINGS.freeShippingMinAmount ? 0 : 99;
    const grandTotal = sub + shipping;

    let text = `🛍️ *NEW ORDER - ${STORE_SETTINGS.storeName}*\n`;
    text += `----------------------------------------\n`;
    text += `👤 *Customer:* ${customerDetails.name}\n`;
    text += `📞 *Phone:* ${customerDetails.phone}\n`;
    text += `📍 *Delivery Address:* ${customerDetails.address}, ${customerDetails.city} - ${customerDetails.pincode}\n`;
    text += `💳 *Payment Method:* ${customerDetails.paymentMethod}\n`;
    if (customerDetails.notes) {
      text += `📝 *Notes:* ${customerDetails.notes}\n`;
    }
    text += `----------------------------------------\n`;
    text += `📦 *ORDER ITEMS:*\n\n`;

    items.forEach((item, index) => {
      text += `${index + 1}. *${item.product.name}*\n`;
      text += `   - Variant: ${item.size} / ${item.color}\n`;
      text += `   - Qty: ${item.quantity} x ${STORE_SETTINGS.currencySymbol}${item.price}\n`;
      text += `   - Subtotal: ${STORE_SETTINGS.currencySymbol}${item.price * item.quantity}\n\n`;
    });

    text += `----------------------------------------\n`;
    text += `💵 *Subtotal:* ${STORE_SETTINGS.currencySymbol}${sub}\n`;
    text += `🚚 *Shipping:* ${shipping === 0 ? 'FREE' : STORE_SETTINGS.currencySymbol + shipping}\n`;
    text += `💰 *TOTAL AMOUNT:* ${STORE_SETTINGS.currencySymbol}${grandTotal}\n`;
    text += `----------------------------------------\n`;
    text += `Please confirm my order and share payment/delivery details! 🙏`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${STORE_SETTINGS.whatsappNumber}?text=${encodedText}`;

    // Confetti!
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
    });

    window.open(whatsappUrl, '_blank');

    setIsCheckoutModalOpen(false);
    setSingleItemCheckout(null);
    if (!itemsToOrder) {
      clearCart();
    }
  };

  const buyNowViaWhatsApp = (product, size = null, color = null) => {
    const chosenSize = size || product.sizes?.[0] || 'Standard';
    const chosenColor = color || product.colors?.[0] || 'Default';
    
    setSingleItemCheckout([
      {
        cartItemId: `${product.id}-${chosenSize}-${chosenColor}`,
        productId: product.id,
        product,
        size: chosenSize,
        color: chosenColor,
        quantity: 1,
        price: product.price,
      },
    ]);
    setIsCheckoutModalOpen(true);
  };

  return (
    <ShopContext.Provider
      value={{
        theme,
        toggleTheme,
        categories: CATEGORIES,
        products: PRODUCTS,
        filteredProducts,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        selectedProductModal,
        setSelectedProductModal,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isCheckoutModalOpen,
        setIsCheckoutModalOpen,
        singleItemCheckout,
        setSingleItemCheckout,
        cartItems,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartSubtotal,
        shippingFee,
        cartTotal,
        wishlist,
        toggleWishlist,
        sendWhatsAppOrder,
        buyNowViaWhatsApp,
        toastMessage,
        showToast,
        storeSettings: STORE_SETTINGS,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
