import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Heart, ShoppingBag, Eye, Star, MessageCircle, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProductCard = ({ product }) => {
  const {
    setSelectedProductModal,
    addToCart,
    buyNowViaWhatsApp,
    wishlist,
    toggleWishlist,
    storeSettings
  } = useContext(ShopContext);

  const isWishlisted = wishlist.includes(product.id);
  const discountPercent =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl surface-card transition-all duration-300 hover:shadow-xl justify-between"
    >
      {/* Product Image Area */}
      <div
        onClick={() => setSelectedProductModal(product)}
        className="relative aspect-square w-full overflow-hidden p-4 flex items-center justify-center cursor-pointer"
        style={{ backgroundColor: 'var(--bg-muted)' }}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-[85%] w-[85%] object-cover rounded-xl transition-transform duration-700 group-hover:scale-105 anti-gravity-shadow"
        />

        {/* Badges Top Left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestSeller && (
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-500 border border-amber-500/30">
              Best Seller
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              New
            </span>
          )}
          {product.codEnabled && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-1">
              <Check className="w-3 h-3" /> COD Available
            </span>
          )}
        </div>

        {/* Wishlist Button Top Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 p-2 rounded-full glass hover:scale-110 transition-all z-10"
          title="Save to Wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-400 hover:text-rose-400'
            }`}
          />
        </button>

        {/* Quick View Hover overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center p-4 bg-gradient-to-t from-black/40 via-transparent to-transparent">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProductModal(product);
            }}
            className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold shadow-lg transition-transform active:scale-95 border"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
          >
            <Eye className="w-3.5 h-3.5" style={{ color: 'var(--accent-brand)' }} />
            <span>Quick View</span>
          </button>
        </div>

      </div>

      {/* Product Content Body */}
      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Brand & Rating */}
          <div className="flex items-center justify-between text-xs mb-1">
            <span
              className="font-bold uppercase text-[10px] tracking-wider"
              style={{ color: 'var(--accent-brand)' }}
            >
              {product.brand}
            </span>
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px]" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-secondary)' }}>
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="font-extrabold">{product.rating}</span>
              <span className="text-[10px] text-slate-400">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Name */}
          <h3
            onClick={() => setSelectedProductModal(product)}
            className="font-bold text-sm line-clamp-2 cursor-pointer transition-colors hover:opacity-80"
            style={{ color: 'var(--text-primary)' }}
          >
            {product.name}
          </h3>
        </div>

        {/* Pricing */}
        <div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-lg font-black" style={{ color: 'var(--text-primary)' }}>
              {storeSettings.currencySymbol}{product.price.toLocaleString()}
            </span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-xs line-through" style={{ color: 'var(--text-muted)' }}>
                  {storeSettings.currencySymbol}{product.originalPrice.toLocaleString()}
                </span>
                <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                  {discountPercent}% OFF
                </span>
              </>
            )}
          </div>
        </div>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
          
          {/* Add to Bag */}
          <button
            onClick={() => addToCart(product)}
            className="py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all border"
            style={{
              backgroundColor: 'var(--bg-muted)',
              color: 'var(--text-primary)',
              borderColor: 'var(--border-default)'
            }}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add Bag</span>
          </button>

          {/* Direct WhatsApp Order */}
          <button
            onClick={() => buyNowViaWhatsApp(product)}
            className="py-2 px-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all shadow-sm bg-emerald-500 text-slate-950 hover:bg-emerald-400"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-slate-950/20" />
            <span>Order WA</span>
          </button>

        </div>

      </div>

    </motion.div>
  );
};
