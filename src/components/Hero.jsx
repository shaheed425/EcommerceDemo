import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { MessageCircle, ShieldCheck, Truck, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero = () => {
  const { storeSettings } = useContext(ShopContext);

  const scrollToProducts = () => {
    const el = document.getElementById('catalog-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative min-h-[85vh] flex items-center py-16 md:py-24 border-b transition-colors duration-300 overflow-hidden"
      style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-subtle)' }}
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-[140px] opacity-20"
          style={{ backgroundColor: 'var(--accent-brand)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Overline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.18em]" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--accent-brand)', border: '1px solid var(--border-default)' }}>
              <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-brand)' }} />
              <span>Zero-G Minimal Luxury • WhatsApp Orders</span>
            </div>

            {/* Title */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
            >
              Curated Fashion &amp; <br />
              <span className="text-gradient">Minimal Apparel</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Discover handcrafted leather handbags, double-breasted trench coats, sapphire crystal watches &amp; footwear. Direct WhatsApp checkout with express shipping.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={scrollToProducts}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md hover:scale-[1.02] active:scale-95"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)'
                }}
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${storeSettings.whatsappNumber}?text=Hi!%20I%20want%20to%20know%20more%20about%20your%20products.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all border surface-card hover:opacity-90"
                style={{ color: 'var(--text-primary)' }}
              >
                <MessageCircle className="w-4 h-4 text-emerald-500 fill-emerald-500/20" />
                <span>Order via WhatsApp</span>
              </a>
            </div>

            {/* Guarantees row */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <Truck className="w-4 h-4 flex-shrink-0 text-emerald-500" />
                <span className="text-xs font-semibold">Free Shipping ₹999+</span>
              </div>
              <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <ShieldCheck className="w-4 h-4 flex-shrink-0 text-emerald-500" />
                <span className="text-xs font-semibold">Verified Quality</span>
              </div>
              <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                <MessageCircle className="w-4 h-4 flex-shrink-0 text-emerald-500" />
                <span className="text-xs font-semibold">Instant Order Support</span>
              </div>
            </div>

          </div>

          {/* Right Image Banner */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              <div className="relative rounded-3xl overflow-hidden surface-card p-4 transition-all duration-500 anti-gravity-float">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"
                    alt="Vogue Collection"
                    className="w-full h-full object-cover object-center anti-gravity-shadow"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
                        <MessageCircle className="w-4 h-4 fill-emerald-500/20" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-100">Direct WhatsApp Ordering</p>
                        <p className="text-[10px] text-slate-400">Fast confirmation • Cash on Delivery</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
