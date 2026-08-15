import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { X, Heart, ShoppingBag, MessageCircle, Trash2 } from 'lucide-react';

export const WishlistDrawer = () => {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    products,
    toggleWishlist,
    addToCart,
    buyNowViaWhatsApp,
    storeSettings
  } = useContext(ShopContext);

  if (!isWishlistOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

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
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              <h2 className="text-lg font-black" style={{ fontFamily: 'var(--font-heading)' }}>
                Wishlist <span className="text-xs font-bold text-rose-500">({wishlistedProducts.length})</span>
              </h2>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 rounded-full border transition-colors"
              style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistedProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 rounded-full flex items-center justify-center border" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}>
                  <Heart className="w-8 h-8 opacity-40 text-rose-500" />
                </div>
                <div>
                  <p className="font-bold text-base">No Saved Items</p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Heart products to save them here</p>
                </div>
              </div>
            ) : (
              wishlistedProducts.map((product) => (
                <div
                  key={product.id}
                  className="p-3.5 rounded-2xl border flex gap-3.5 items-center"
                  style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover border"
                    style={{ borderColor: 'var(--border-default)', backgroundColor: 'var(--bg-surface)' }}
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs truncate">
                      {product.name}
                    </h4>
                    <p className="font-extrabold text-xs mt-1 text-emerald-500">
                      {storeSettings.currencySymbol}{product.price.toLocaleString()}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => addToCart(product)}
                        className="px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
                      >
                        <ShoppingBag className="w-3 h-3" /> Add Bag
                      </button>
                      <button
                        onClick={() => {
                          setIsWishlistOpen(false);
                          buyNowViaWhatsApp(product);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[11px] font-black flex items-center gap-1"
                      >
                        <MessageCircle className="w-3 h-3" /> Buy WA
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="p-2 text-rose-500 opacity-70 hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>
              ))
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
