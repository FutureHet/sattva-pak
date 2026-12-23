import { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import { PACKAGING_GALLERY } from '../data/catalog';
import { assetUrl } from '../lib/config';
import { LightboxModal } from './LightboxModal';

export function PackagingSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="packaging" className="bg-parchment border-b border-sand py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-medium mb-3">
            Packaging Gallery
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-espresso font-normal leading-[1.15]">
            Quiet craft, from crest to compartment.
          </h2>
          <p className="text-sm sm:text-[15px] text-taupe font-light leading-relaxed mt-4">
            Unbleached parchment liners, matte cotton-paper keepsake boxes, and brushed brass-lid
            glass jars designed for gifting home with dignity. Select any study to inspect closer.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-7 lg:gap-8">
          {PACKAGING_GALLERY.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group text-left bg-alabaster border border-sand p-3.5 sm:p-4 shadow-card hover:shadow-editorial transition-shadow duration-300 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-alabaster border border-sand/70">
                <img
                  src={assetUrl(item.image)}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                    item.id === 'crest-emblem' ? 'object-contain p-3 bg-alabaster' : 'object-cover'
                  }`}
                />
                <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-alabaster/95 border border-sand text-[10px] uppercase tracking-[0.18em] text-espresso opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ZoomIn className="w-3.5 h-3.5 text-terracotta" />
                    <span>Inspect</span>
                  </span>
                </div>
              </div>

              <div className="pt-5 pb-2 px-1 space-y-1.5 flex-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-semibold">
                  Study 0{idx + 1}
                </p>
                <h3 className="font-serif text-xl text-espresso group-hover:text-terracotta transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-taupe leading-relaxed font-light">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <LightboxModal
        items={PACKAGING_GALLERY}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
