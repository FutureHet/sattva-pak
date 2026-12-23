import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PackagingItem } from '../data/catalog';
import { assetUrl } from '../lib/config';

interface LightboxModalProps {
  items: PackagingItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (event.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  const item = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {item && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-espresso/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-4xl w-full bg-alabaster border border-sand shadow-2xl overflow-hidden"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 bg-alabaster/90 hover:bg-terracotta text-espresso hover:text-alabaster border border-sand flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Image viewport */}
            <div className="relative bg-parchment flex items-center justify-center max-h-[68vh] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={item.id}
                  src={assetUrl(item.image)}
                  alt={item.alt}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              </AnimatePresence>

              {/* Prev / Next */}
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous packaging image"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-alabaster/90 hover:bg-espresso text-espresso hover:text-alabaster border border-sand flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next packaging image"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-alabaster/90 hover:bg-espresso text-espresso hover:text-alabaster border border-sand flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Caption Bar */}
            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-sand bg-alabaster">
              <div className="space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-terracotta font-semibold">
                  Plate 0{activeIndex + 1} / 0{items.length}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl text-espresso">{item.title}</h3>
                <p className="text-sm text-taupe font-light leading-relaxed max-w-2xl">
                  {item.detail}
                </p>
              </div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-taupe shrink-0">
                Use ← → keys or Esc
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
