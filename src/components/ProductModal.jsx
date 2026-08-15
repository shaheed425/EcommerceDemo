import React, { useContext, useState, useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import {
  X,
  Star,
  MessageCircle,
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  Share2
} from 'lucide-react';

export const ProductModal = () => {
  const {
    selectedProductModal,
    setSelectedProductModal,
    addToCart,
    buyNowViaWhatsApp,
    wishlist,
    toggleWishlist,
    storeSettings,
    showToast
  } = useContext(ShopContext);

  if (!selectedProductModal) return null;

  const product = selectedProductModal;
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'Standard');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || 'Default');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedSize(product.sizes?.[0] || 'Standard');
    setSelectedColor(product.colors?.[0] || 'Default');
    setQuantity(1);
  }, [product]);

  const isWishlisted = wishlist.includes(product.id);
  const discountPercent =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} on ${storeSettings.storeName}!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto">
      
      {/* Modal Box */}
      <div
        className="relative w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden my-8 border flex flex-col md:flex-row max-h-[90vh]"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
          color: 'var(--text-primary)'
        }}
      >
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedProductModal(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full border transition-all"
          style={{
            backgroundColor: 'var(--bg-muted)',
            borderColor: 'var(--border-default)',
            color: 'var(--text-primary)'
          }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Gallery */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between" style={{ backgroundColor: 'var(--bg-muted)' }}>
          
          <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 border" style={{ borderColor: 'var(--border-default)' }}>
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center anti-gravity-shadow"
            />
            {product.isBestSeller && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase bg-amber-500 text-slate-950">
                Best Seller
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-14 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                    activeImageIndex === idx ? 'border-indigo-500 scale-105' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* Right Details */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6 max-h-[80vh] md:max-h-[90vh]">
          
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-brand)' }}>
                {product.brand} • {product.category}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="p-2 rounded-full border text-xs"
                  style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="p-2 rounded-full border text-xs"
                  style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-black leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
              {product.name}
            </h2>

            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold" style={{ backgroundColor: 'var(--bg-muted)' }}>
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
              </div>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({product.reviewCount} customer reviews)</span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-2xl border flex items-center justify-between" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}>
            <div>
              <span className="text-xs block font-medium" style={{ color: 'var(--text-muted)' }}>Price</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black">
                  {storeSettings.currencySymbol}{product.price.toLocaleString()}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-xs line-through" style={{ color: 'var(--text-muted)' }}>
                    {storeSettings.currencySymbol}{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            {discountPercent > 0 && (
              <span className="px-3 py-1 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                {discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">
                Color: <span style={{ color: 'var(--accent-brand)' }}>{selectedColor}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((clr) => (
                  <button
                    key={clr}
                    onClick={() => setSelectedColor(clr)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      selectedColor === clr ? 'shadow-sm' : ''
                    }`}
                    style={{
                      backgroundColor: selectedColor === clr ? 'var(--accent)' : 'var(--bg-muted)',
                      color: selectedColor === clr ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                      borderColor: selectedColor === clr ? 'var(--accent)' : 'var(--border-default)'
                    }}
                  >
                    {clr}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider block">
                Size: <span style={{ color: 'var(--accent-brand)' }}>{selectedSize}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-[44px] h-10 px-3 rounded-xl text-xs font-bold border transition-all ${
                      selectedSize === sz ? 'shadow-sm font-extrabold' : ''
                    }`}
                    style={{
                      backgroundColor: selectedSize === sz ? 'var(--accent)' : 'var(--bg-muted)',
                      color: selectedSize === sz ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                      borderColor: selectedSize === sz ? 'var(--accent)' : 'var(--border-default)'
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider block">Quantity</label>
            <div className="inline-flex items-center rounded-xl p-1 border" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}>
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg font-bold flex items-center justify-center text-xs"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                -
              </button>
              <span className="w-12 text-center text-xs font-extrabold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-lg font-bold flex items-center justify-center text-xs"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                +
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <h4 className="text-xs font-bold uppercase tracking-wider">Description</h4>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {product.description}
            </p>
          </div>

          {/* Specs */}
          {product.specifications && (
            <div className="space-y-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <h4 className="text-xs font-bold uppercase tracking-wider">Specifications</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="p-2.5 rounded-xl border" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}>
                    <span className="block text-[10px] uppercase font-bold" style={{ color: 'var(--text-muted)' }}>{key}</span>
                    <span className="font-bold text-xs">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action CTAs */}
          <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            
            {/* Direct WhatsApp Order */}
            <button
              onClick={() => {
                buyNowViaWhatsApp(product, selectedSize, selectedColor);
                setSelectedProductModal(null);
              }}
              className="w-full py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950/20" />
              <span>Instant Order on WhatsApp</span>
            </button>

            {/* Add to Bag */}
            <button
              onClick={() => {
                addToCart(product, selectedSize, selectedColor, quantity);
                setSelectedProductModal(null);
              }}
              className="w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border transition-all"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
                borderColor: 'var(--accent)'
              }}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Bag</span>
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};
