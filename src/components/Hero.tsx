import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { BRAND, assetUrl } from '../lib/config';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-alabaster paper-grain border-b border-sand"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-terracotta font-medium">
              <span className="w-8 h-px bg-gold" aria-hidden="true" />
              <span>{BRAND.origin} · {BRAND.currentBatchLabel}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-[58px] leading-[1.08] text-espresso font-normal tracking-[-0.015em]">
              Nourishment Over Sweetness.
              <span className="block italic text-terracotta mt-2 font-normal">
                Handcrafted Winter Pak from Kalol.
              </span>
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.72] text-taupe max-w-xl font-light">
              Traditional Gujarati <span className="text-espresso font-normal italic">Shiyadu Pak</span>{' '}
              returned to its honest roots: low or zero refined sugar, pure cow ghee, whole roasted
              nuts, and warming winter spices — slow-cooked in small numbered batches by a dedicated
              1–2 person home kitchen.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#collection"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-terracotta text-alabaster text-xs uppercase tracking-[0.18em] font-medium hover:bg-terracotta-dark transition-colors duration-200"
              >
                <span>Explore Collection</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#story"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-espresso/25 text-espresso text-xs uppercase tracking-[0.18em] font-medium hover:border-terracotta hover:text-terracotta transition-colors duration-200 bg-transparent"
              >
                <span>Read Our Story</span>
              </a>
            </div>

            {/* Subtle Metadata Strip */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-sand max-w-lg">
              <div>
                <p className="font-serif text-lg sm:text-xl text-espresso">Zero</p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-taupe mt-0.5">
                  Refined Sugar
                </p>
              </div>
              <div>
                <p className="font-serif text-lg sm:text-xl text-espresso">Pure Ghee</p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-taupe mt-0.5">
                  Slow-Roasted
                </p>
              </div>
              <div>
                <p className="font-serif text-lg sm:text-xl text-espresso">Sat – Sun</p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-taupe mt-0.5">
                  Fresh Dispatch
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Showcase Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative p-3 sm:p-4 bg-parchment border border-sand shadow-editorial">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand/30 group">
                <img
                  src={assetUrl('./images/trio-showcase.jpg')}
                  alt="Overhead editorial view of Sattva Pak winter specialty boxes filled with Adadiya Pak, Salam Pak, and Khajur Pak alongside brass-lid glass jars"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width={1152}
                  height={864}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Caption Footnote */}
              <div className="flex items-center justify-between gap-4 pt-3.5 px-1">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-taupe">
                  <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span>The Winter Trio · Parchment-Lined Edition</span>
                </div>
                <span className="font-serif italic text-xs text-espresso/80 hidden sm:inline">
                  Kalol Kitchen
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
