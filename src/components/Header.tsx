import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND, assetUrl, buildWhatsAppUrl } from '../lib/config';

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Collection', href: '#collection' },
  { label: 'Packaging', href: '#packaging' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerWhatsAppUrl = buildWhatsAppUrl(
    `Namaste ${BRAND.name}, I would like to reserve a box from ${BRAND.currentBatchLabel}.`
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-alabaster/95 backdrop-blur-md border-sand shadow-[0_8px_24px_-20px_rgba(42,33,28,0.25)]'
          : 'bg-alabaster/90 backdrop-blur-sm border-sand/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Left Navigation (Desktop) / Menu Toggle (Mobile) */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 text-espresso hover:text-terracotta transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.18em] text-taupe hover:text-terracotta transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Centered Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 justify-center text-center focus:outline-none"
        >
          <img
            src={assetUrl('./images/logo.png')}
            alt="Sattva Pak emblem"
            className="w-8 h-8 object-contain rounded-full mix-blend-multiply opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <span className="font-serif text-lg sm:text-[22px] tracking-[0.22em] text-espresso font-medium whitespace-nowrap">
            {BRAND.wordmark}
          </span>
        </a>

        {/* Right CTA */}
        <div className="flex items-center justify-end">
          <a
            href={headerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-2.5 bg-terracotta text-alabaster text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-terracotta-dark transition-colors duration-200 whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Order on WhatsApp</span>
            <span className="sm:hidden">Order</span>
          </a>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden border-t border-sand bg-parchment/95 backdrop-blur-md"
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-xs uppercase tracking-[0.2em] text-espresso hover:text-terracotta py-1.5 border-b border-sand/60 last:border-b-0 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <p className="text-[11px] text-taupe pt-1">
                {BRAND.origin} · {BRAND.currentBatchLabel}
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
