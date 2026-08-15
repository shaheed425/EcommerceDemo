import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { X, Trash2, ShoppingBag, MessageCircle, ArrowRight, Truck } from 'lucide-react';

export const CartDrawer = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    shippingFee,
    cartTotal,
    storeSettings,
    setIsCheckoutModalOpen
  } = useContext(ShopContext);

  if (!isCartOpen) return null;

  const freeShippingNeeded = Math.max(0, storeSettings.freeShippingMinAmount - cartSubtotal);
  const freeShippingProgress = Math.min(
    100,
    (cartSubtotal / storeSettings.freeShippingMinAmount) * 100
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        
        <div
          className="w-screen max-w-md shadow-2xl flex flex-col justify-between border-l"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
            color: 'var(--text-primary)'
          }}
        >
          
          {/* Header */}
          <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" style={{ color: 'var(--accent-brand)' }} />
              <h2 className="text-lg font-black" style={{ fontFamily: 'var(--font-heading)' }}>
                Shopping Bag <span className="text-xs font-bold" style={{ color: 'var(--accent-brand)' }}>({cartItems.length})</span>
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full border transition-colors"
              style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Indicator */}
          <div className="px-6 py-3 border-b" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center justify-between text-xs mb-1.5 font-semibold">
              <span className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-emerald-500" />
                {freeShippingNeeded === 0 ? (
                  <span className="text-emerald-500 font-bold">Free Shipping Unlocked! 🎉</span>
                ) : (
                  <span>Add {storeSettings.currencySymbol}{freeShippingNeeded} more for FREE shipping</span>
                )}
              </span>
              <span className="text-[10px] font-bold">{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border-default)' }}>
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 rounded-full flex items-center justify-center border" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}>
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <div>
                  <p className="font-bold text-base">Your Bag is Empty</p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Explore catalog to add items</p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }}
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.cartItemId}
                  className="p-3.5 rounded-2xl border flex gap-3.5 items-center"
                  style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover border"
                    style={{ borderColor: 'var(--border-default)', backgroundColor: 'var(--bg-surface)' }}
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      Size: <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{item.size}</span> • Color: <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{item.color}</span>
                    </p>

                    <div className="flex items-center justify-between mt-2">
                      <span className="font-black text-sm">
                        {storeSettings.currencySymbol}{(item.price * item.quantity).toLocaleString()}
                      </span>

                      <div className="flex items-center border rounded-lg" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}>
                        <button
                          onClick={() => updateCartQuantity(item.cartItemId, item.quantity - 1)}
                          className="w-6 h-6 text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.cartItemId, item.quantity + 1)}
                          className="w-6 h-6 text-xs font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.cartItemId)}
                    className="p-2 text-rose-500 opacity-70 hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t space-y-4" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}>
              
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                  <span>Subtotal</span>
                  <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{storeSettings.currencySymbol}{cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--text-secondary)' }}>
                  <span>Shipping</span>
                  <span className="font-bold text-emerald-500">
                    {shippingFee === 0 ? 'FREE' : `${storeSettings.currencySymbol}${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black pt-2 border-t" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>
                  <span>Total Amount</span>
                  <span style={{ color: 'var(--accent-brand)' }}>{storeSettings.currencySymbol}{cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutModalOpen(true);
                }}
                className="w-full py-4 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-400 shadow-md transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-slate-950/20" />
                <span>Checkout via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
