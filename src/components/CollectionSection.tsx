import { motion } from 'framer-motion';
import { PRODUCTS } from '../data/catalog';
import { ProductCard } from './ProductCard';

const IMAGE_POSITIONS: Record<string, string> = {
  'adadiya-pak': 'object-center',
  'salam-pak': 'object-[50%_50%]',
  'khajur-pak': 'object-[50%_74%]',
  'winter-trio-hamper': 'object-[50%_38%]',
};

export function CollectionSection() {
  return (
    <section id="collection" className="bg-alabaster border-b border-sand py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-medium mb-3">
              The Winter Collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-espresso font-normal leading-[1.15]">
              Four small-batch expressions for the colder months.
            </h2>
          </div>
          <p className="text-sm text-taupe font-light max-w-sm leading-relaxed">
            Select a weight tier below to preview pricing and launch a pre-filled WhatsApp order
            message directly with our Kalol kitchen.
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 items-start">
          {PRODUCTS.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              imagePositionClass={IMAGE_POSITIONS[product.id] ?? 'object-center'}
            />
          ))}
        </div>

        {/* Pricing Footnote */}
        <p className="text-xs text-taupe/90 text-center mt-12 max-w-2xl mx-auto leading-relaxed">
          *Indicative INR prices shown are pre-publish placeholders pending final harvest nut &amp;
          desi ghee batch confirmation. All items are crafted as traditional culinary delicacies
          and are not intended to diagnose, treat, or cure any medical condition.
        </p>
      </div>
    </section>
  );
}
