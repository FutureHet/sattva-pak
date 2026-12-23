import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MessageCircle, ShieldCheck, Sparkles, ThermometerSun } from 'lucide-react';
import type { Product } from '../data/catalog';
import { BRAND, assetUrl, buildWhatsAppUrl, formatINR } from '../lib/config';

interface ProductCardProps {
  product: Product;
  index: number;
  imagePositionClass?: string;
}

export function ProductCard({
  product,
  index,
  imagePositionClass = 'object-center',
}: ProductCardProps) {
  const [selectedIdx, setSelectedIdx] = useState(
    product.weights.length > 1 && product.weights[1].grams === 500 ? 1 : 0
  );
  const [ledgerOpen, setLedgerOpen] = useState(false);

  const selectedWeight = product.weights[selectedIdx];
  const whatsappMessage = [
    `Namaste ${BRAND.name},`,
    `I would like to order from ${BRAND.currentBatchLabel}:`,
    `• Product: ${product.name}`,
    `• Weight: ${selectedWeight.label}${selectedWeight.note ? ` (${selectedWeight.note})` : ''}`,
    `• Listed Price: ${formatINR(selectedWeight.priceInr)}`,
    `Please confirm availability and Sat–Sun dispatch/pickup details.`,
  ].join('\n');

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group bg-alabaster border border-sand flex flex-col justify-between shadow-card hover:shadow-editorial transition-shadow duration-300"
    >
      <div>
        {/* Product Image */}
        <div className="relative aspect-[16/11] overflow-hidden bg-parchment border-b border-sand">
          <img
            src={assetUrl(product.image)}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
            width={1152}
            height={864}
            className={`w-full h-full object-cover ${imagePositionClass} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/20 via-transparent to-transparent pointer-events-none" />

          {/* Top Left Batch Code */}
          <span className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-alabaster/92 backdrop-blur-sm border border-sand text-[10px] tracking-[0.2em] uppercase text-espresso font-medium">
            {product.batchCode}
          </span>

          {/* Top Right Badge */}
          {product.badge && (
            <span className="absolute top-3.5 right-3.5 px-2.5 py-1 bg-terracotta text-alabaster text-[10px] tracking-[0.14em] uppercase font-medium">
              {product.badge}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-5">
          {/* Header & Price */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-gold-dark font-medium">
                {product.category}
              </p>
              <h3 className="font-serif text-2xl sm:text-[26px] text-espresso font-medium mt-1 leading-tight">
                {product.name}
              </h3>
              <p className="text-xs text-taupe mt-1 tracking-wide">{product.gujaratiSubtitle}</p>
            </div>

            <div className="text-right shrink-0">
              <AnimatePresence mode="wait">
                <motion.p
                  key={selectedWeight.label}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.18 }}
                  className="font-serif text-2xl sm:text-[26px] text-terracotta font-medium"
                >
                  {formatINR(selectedWeight.priceInr)}
                </motion.p>
              </AnimatePresence>
              <p className="text-[11px] text-taupe mt-0.5">
                {selectedWeight.note ?? selectedWeight.label}
              </p>
            </div>
          </div>

          <p className="text-sm leading-[1.75] text-taupe font-light">{product.description}</p>

          {/* Sweetener Tag */}
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-espresso bg-parchment border border-sand px-3 py-1.5">
            <Sparkles className="w-3 h-3 text-gold shrink-0" />
            <span>{product.sweetenerTag}</span>
          </div>

          {/* Interactive Weight Pills */}
          <div className="pt-2 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.18em] text-taupe font-medium">
                Select Weight
              </span>
              <span className="text-[11px] text-taupe">Indicative INR pricing*</span>
            </div>
            <div
              role="radiogroup"
              aria-label={`Select weight for ${product.name}`}
              className="flex flex-wrap gap-2"
            >
              {product.weights.map((option, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={option.label}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedIdx(idx)}
                    className={`px-4 py-2 text-xs font-medium tracking-[0.06em] border transition-all duration-200 ${
                      active
                        ? 'bg-espresso text-alabaster border-espresso'
                        : 'bg-alabaster text-espresso border-sand hover:border-terracotta hover:text-terracotta'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions & Expandable Ingredient Ledger */}
      <div className="px-6 sm:px-8 pb-6 sm:pb-8 space-y-4">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-terracotta text-alabaster text-xs uppercase tracking-[0.16em] font-medium hover:bg-terracotta-dark transition-colors duration-200"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>
            Order {selectedWeight.label} on WhatsApp · {formatINR(selectedWeight.priceInr)}
          </span>
        </a>

        {/* Expandable Ingredient Ledger */}
        <div className="border-t border-sand pt-4">
          <button
            type="button"
            onClick={() => setLedgerOpen((open) => !open)}
            aria-expanded={ledgerOpen}
            className="w-full flex items-center justify-between gap-3 text-left group/ledger py-1"
          >
            <span className="text-[11px] uppercase tracking-[0.18em] text-espresso font-medium group-hover/ledger:text-terracotta transition-colors">
              Ingredient Ledger
            </span>
            <ChevronDown
              className={`w-4 h-4 text-gold-dark transition-transform duration-300 ${
                ledgerOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {ledgerOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-4 pb-1 space-y-4 text-sm text-taupe font-light">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-terracotta font-semibold mb-1.5">
                      Key Ingredients
                    </p>
                    <ul className="space-y-1.5">
                      {product.ingredientLedger.keyIngredients.map((item) => (
                        <li key={item} className="flex items-start gap-2 leading-relaxed">
                          <span className="w-1 h-1 rounded-full bg-gold mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-parchment/75 border border-sand p-3.5 space-y-2.5">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-gold-dark mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-espresso font-semibold">
                          Sweetener Note
                        </p>
                        <p className="text-xs leading-relaxed text-taupe mt-0.5">
                          {product.ingredientLedger.sweetenerNote}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 pt-2 border-t border-sand/80">
                      <ThermometerSun className="w-4 h-4 text-terracotta mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-espresso font-semibold">
                          Ambient Storage Guidance
                        </p>
                        <p className="text-xs leading-relaxed text-taupe mt-0.5">
                          {product.ingredientLedger.storageGuidance}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs italic font-serif text-espresso/80">
                    {product.ingredientLedger.culinaryNote}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
}
