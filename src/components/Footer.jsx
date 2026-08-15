import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { ArrowUpRight, MessageCircle, Truck, ShieldCheck, Heart } from 'lucide-react';

export const Footer = () => {
  const { storeSettings, categories, setSelectedCategory } = useContext(ShopContext);
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Shop',
      links: [
        { name: 'All Products', id: 'all' },
        { name: 'Clothing', id: 'clothing' },
        { name: 'Bags & Leather', id: 'bags' },
        { name: 'Watches', id: 'accessories' },
        { name: 'Footwear', id: 'footwear' },
      ],
    },
    {
      title: 'Support',
      links: [
        { name: 'WhatsApp Support', url: `https://wa.me/${storeSettings.whatsappNumber}`, external: true },
        { name: 'Order via WhatsApp', url: `https://wa.me/${storeSettings.whatsappNumber}`, external: true },
        { name: 'Shipping Info', id: 'all' },
        { name: 'Returns & Refunds', id: 'all' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Vogue & Co', id: 'all' },
        { name: 'Terms & Conditions', id: 'all' },
        { name: 'Privacy Policy', id: 'all' },
      ],
    },
  ];

  return (
    <footer
      className="transition-colors duration-300 border-t"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-default)',
        color: 'var(--text-primary)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <div
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 cursor-pointer"
            >
              <span
                className="text-xl font-black tracking-[0.15em] uppercase"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}
              >
                VOGUE
              </span>
              <span
                className="text-xl font-light tracking-[0.15em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                &amp;CO
              </span>
            </div>
            
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--text-muted)' }}>
              Curated premium collection of trending fashion, leather handbags, timepieces and footwear. Order directly via WhatsApp with express delivery.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border-default)'
                }}
              >
                🚚 COD Available
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border-default)'
                }}
              >
                💬 WhatsApp Order
              </span>
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3
                className="text-[11px] font-bold uppercase tracking-[0.16em]"
                style={{ color: 'var(--text-primary)' }}
              >
                {section.title}
              </h3>
              <ul className="space-y-2.5 text-xs">
                {section.links.map((link) => (
                  <li key={link.name}>
                    {link.external ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:opacity-100"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span>{link.name}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedCategory(link.id);
                          document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="transition-colors hover:opacity-100"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {link.name}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom Bar */}
        <div
          className="py-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          <p>© {currentYear} VOGUE &amp; CO. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for zero-G static e-commerce</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
