import { motion } from 'framer-motion';
import { KITCHEN_RHYTHM, STORY_PILLARS } from '../data/catalog';
import { BRAND } from '../lib/config';

export function StorySection() {
  return (
    <section id="story" className="bg-parchment/60 border-b border-sand py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Editorial Narrative */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-medium mb-4">
              Our Story · શિયાળુ પાક
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.16] text-espresso font-normal">
              Shiyadu Pak, reclaimed from sugar-heavy mithai.
            </h2>
            <div className="w-16 h-px bg-gold mt-7" aria-hidden="true" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5 text-[15px] sm:text-base leading-[1.82] text-taupe font-light"
          >
            <p>
              Every Gujarati winter once opened with the aroma of urad flour, pure ghee, and
              pounded cardamom warming a family kitchen. Somewhere along the way, commercial
              confectioners turned winter pak into dense, glossy squares loaded with refined white
              sugar and shortcuts.
            </p>
            <p>
              <strong className="font-medium text-espresso">{BRAND.name}</strong> began in our home
              kitchen in {BRAND.origin} with a quieter conviction: winter food (locally sought as{' '}
              <em>Shiyadu Pak</em> or <em>Siyadu Pak</em>) should feel deeply grounding, gently
              sweet, and unmistakably homemade. By replacing sugar spikes with whole dates or
              minimal unrefined desi jaggery, we let toasted nuts, slow-browned ghee, and aromatic
              warming spices speak for themselves.
            </p>
            <p className="text-sm italic font-serif text-espresso/85 pt-1">
              Every batch is strictly culinary — prepared by hand for traditional seasonal
              nourishment and joyful family tables, never as a medical substitute.
            </p>
          </motion.div>
        </div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mt-16 sm:mt-20">
          {STORY_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-alabaster border border-sand p-7 sm:p-8 flex flex-col justify-between shadow-card"
            >
              <div>
                <span className="font-serif italic text-gold text-xl">{pillar.number}</span>
                <h3 className="font-serif text-xl sm:text-[22px] text-espresso mt-3 mb-3 font-medium">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-[1.75] text-taupe font-light">{pillar.summary}</p>
              </div>
              <div className="w-10 h-px bg-sand mt-7" aria-hidden="true" />
            </motion.article>
          ))}
        </div>

        {/* Weekly Small-Batch Rhythm */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 pt-12 border-t border-sand"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <h3 className="font-serif text-2xl text-espresso">The Weekly Kitchen Rhythm</h3>
            <p className="text-xs uppercase tracking-[0.16em] text-taupe">
              {BRAND.kitchenNote}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {KITCHEN_RHYTHM.map((step) => (
              <div
                key={step.days}
                className="border-l-2 border-gold pl-5 py-1 space-y-1.5"
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                  {step.days}
                </p>
                <h4 className="font-serif text-lg text-espresso">{step.stage}</h4>
                <p className="text-sm text-taupe leading-relaxed font-light">{step.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
