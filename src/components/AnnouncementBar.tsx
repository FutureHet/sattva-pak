import { BRAND } from '../lib/config';

export function AnnouncementBar() {
  return (
    <div className="bg-terracotta text-alabaster px-4 py-2.5 text-center border-b border-terracotta-dark/40">
      <p className="text-[11px] sm:text-xs font-medium tracking-[0.08em] uppercase leading-relaxed">
        {BRAND.announcement}
      </p>
    </div>
  );
}
