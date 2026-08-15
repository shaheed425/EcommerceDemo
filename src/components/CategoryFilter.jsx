import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import {
  LayoutGrid,
  Shirt,
  ShoppingBag,
  Watch,
  Footprints,
  ArrowUpDown
} from 'lucide-react';

export const CategoryFilter = () => {
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    filteredProducts
  } = useContext(ShopContext);

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Shirt':
        return <Shirt className="w-3.5 h-3.5" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-3.5 h-3.5" />;
      case 'Watch':
        return <Watch className="w-3.5 h-3.5" />;
      case 'Footprints':
        return <Footprints className="w-3.5 h-3.5" />;
      default:
        return <LayoutGrid className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div id="catalog-section" className="py-10 border-b transition-colors" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header Title & Sort Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--accent-brand)' }}>
              Curated Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
              Explore Products
            </h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Showing <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{filteredProducts.length}</span> luxury items ready for instant WhatsApp order
            </p>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <div
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)',
                color: 'var(--text-secondary)'
              }}
            >
              <ArrowUpDown className="w-3.5 h-3.5" style={{ color: 'var(--accent-brand)' }} />
              <span className="font-semibold text-slate-400">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent font-bold focus:outline-none cursor-pointer"
                style={{ color: 'var(--text-primary)' }}
              >
                <option value="featured" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Featured</option>
                <option value="price-low" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Price: Low to High</option>
                <option value="price-high" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Price: High to Low</option>
                <option value="rating" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                  isActive ? 'shadow-sm' : ''
                }`}
                style={{
                  backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-muted)',
                  color: isActive ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                  borderColor: isActive ? 'var(--accent)' : 'var(--border-default)',
                }}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
