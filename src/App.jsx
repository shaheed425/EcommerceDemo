import React, { useContext } from 'react';
import { ShopProvider, ShopContext } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { WhatsAppCheckoutModal } from './components/WhatsAppCheckoutModal';
import { Footer } from './components/Footer';
import { MessageCircle, PackageX } from 'lucide-react';

const MainAppContent = () => {
  const {
    filteredProducts,
    toastMessage,
    storeSettings
  } = useContext(ShopContext);

  return (
    <div
      className="min-h-screen flex flex-col justify-between transition-colors duration-300 selection:bg-indigo-500 selection:text-white"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      
      {/* Toast Alert Banner */}
      {toastMessage && (
        <div
          className="fixed bottom-6 left-6 z-50 px-4 py-3 rounded-2xl font-bold text-xs shadow-2xl flex items-center gap-2 border animate-bounce"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-contrast)',
            borderColor: 'var(--border-default)'
          }}
        >
          <span>✨</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating Action WhatsApp Button */}
      <a
        href={`https://wa.me/${storeSettings.whatsappNumber}?text=Hi!%20I%20am%20browsing%20${encodeURIComponent(storeSettings.storeName)}%20and%20need%20assistance.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-emerald-500 text-slate-950 hover:bg-emerald-400 hover:scale-110 transition-all shadow-2xl flex items-center justify-center group"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-slate-950/20" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-xs font-black pl-0 group-hover:pl-2">
          Chat With Us
        </span>
      </a>

      {/* Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <Hero />

        {/* Category Filter & Sort Toolbar */}
        <CategoryFilter />

        {/* Product Catalog Grid */}
        <section className="py-12" style={{ backgroundColor: 'var(--bg-primary)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center space-y-4 max-w-md mx-auto">
                <div
                  className="w-16 h-16 rounded-full border flex items-center justify-center mx-auto"
                  style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--border-default)' }}
                >
                  <PackageX className="w-8 h-8 opacity-40" />
                </div>
                <h3 className="text-lg font-bold" style={{ fontFamily: 'var(--font-heading)' }}>No Products Found</h3>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Try clearing your search query or selecting another category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

          </div>
        </section>

      </main>

      {/* Drawers & Modals */}
      <ProductModal />
      <CartDrawer />
      <WishlistDrawer />
      <WhatsAppCheckoutModal />

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <MainAppContent />
    </ShopProvider>
  );
}
