import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Instagram, Mail, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';
import { BRAND, assetUrl, buildWhatsAppUrl } from '../lib/config';

export function Footer() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const year = new Date().getFullYear();

  const footerWaUrl = buildWhatsAppUrl(
    `Namaste ${BRAND.name}, I have a quick question about winter pak storage or dispatch.`
  );

  return (
    <footer className="bg-espresso text-alabaster/90">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 pb-14 border-b border-alabaster/15">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-alabaster p-1 flex items-center justify-center shrink-0">
                <img
                  src={assetUrl('./images/logo.png')}
                  alt="Sattva Pak emblem"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <p className="font-serif text-xl tracking-[0.2em] text-alabaster">
                  {BRAND.wordmark}
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-gold mt-0.5">
                  {BRAND.origin}
                </p>
              </div>
            </div>

            <p className="text-sm text-alabaster/70 font-light leading-relaxed max-w-sm">
              Artisanal homemade Gujarati winter wellness pak — crafted with pure ghee, whole nuts,
              warming spices, and honest sweetness in numbered weekly batches.
            </p>

            {/* Social / Contact Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={footerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-alabaster/20 text-[11px] uppercase tracking-[0.14em] text-alabaster hover:border-gold hover:text-gold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Sattva Pak on Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-alabaster/20 text-[11px] uppercase tracking-[0.14em] text-alabaster hover:border-gold hover:text-gold transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email Sattva Pak"
                className="inline-flex items-center justify-center w-9 h-9 border border-alabaster/20 text-alabaster hover:border-gold hover:text-gold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Storage & Shipping FAQ Notes */}
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-medium mb-4">
              Storage &amp; Dispatch Notes
            </p>
            <div className="divide-y divide-alabaster/12 border-t border-b border-alabaster/12">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-3.5 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-serif text-[15px] text-alabaster hover:text-gold transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gold shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 text-xs sm:text-[13px] text-alabaster/70 font-light leading-relaxed max-w-2xl">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-alabaster/60">
          <div className="space-y-1">
            <p>
              © {year} {BRAND.name}. Handcrafted in {BRAND.origin}. All rights reserved.
            </p>
            <p className="text-alabaster/50">
              {BRAND.fssaiNumber} · Framed strictly around culinary ingredients and traditional
              seasonal nourishment.
            </p>
          </div>
          <div className="flex items-center gap-5 uppercase tracking-[0.16em]">
            <a href="#story" className="hover:text-gold transition-colors">
              Story
            </a>
            <a href="#collection" className="hover:text-gold transition-colors">
              Collection
            </a>
            <a href="#packaging" className="hover:text-gold transition-colors">
              Packaging
            </a>
            <a href="#contact" className="hover:text-gold transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
