import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Clock, Globe2, MapPin, MessageCircle, Send } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../lib/config';

export function ContactSection() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('Kalol');
  const [interest, setInterest] = useState('The Winter Trio Hamper');
  const [notes, setNotes] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      `Namaste ${BRAND.name}, I have a batch inquiry:`,
      `• Name: ${name.trim() || 'Guest'}`,
      `• Delivery / Pickup Area: ${city}`,
      `• Interested In: ${interest}`,
      notes.trim() ? `• Notes / Gift Message: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedUrl(buildWhatsAppUrl(message));
  };

  const quickOrderUrl = buildWhatsAppUrl(
    `Namaste ${BRAND.name}, I would like to reserve a box from ${BRAND.currentBatchLabel}. Please share this week's availability.`
  );

  return (
    <section id="contact" className="bg-alabaster border-b border-sand py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-medium mb-3">
                Contact &amp; Pre-Order
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-espresso font-normal leading-[1.16]">
                Reserve directly with our Kalol kitchen.
              </h2>
              <p className="text-sm sm:text-[15px] text-taupe font-light leading-[1.78] mt-4">
                We roast strictly against confirmed orders so every jar arrives aromatic and fresh.
                Reach us directly on WhatsApp or leave an inquiry note for hampers and gifting.
              </p>
            </div>

            {/* Kitchen & Dispatch Details */}
            <div className="space-y-5 border-t border-sand pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-terracotta mt-1 shrink-0" />
                <div>
                  <h3 className="font-serif text-base text-espresso">Home Kitchen Base</h3>
                  <p className="text-sm text-taupe font-light mt-0.5 leading-relaxed">
                    {BRAND.origin} — pickup address shared privately upon batch confirmation.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-terracotta mt-1 shrink-0" />
                <div>
                  <h3 className="font-serif text-base text-espresso">Dispatch Cadence</h3>
                  <p className="text-sm text-taupe font-light mt-0.5 leading-relaxed">
                    Orders close Wednesday evening · Cooked Thu–Fri · Dispatched Sat–Sun across{' '}
                    {BRAND.deliveryAreas.join(', ')}.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Globe2 className="w-4 h-4 text-terracotta mt-1 shrink-0" />
                <div>
                  <h3 className="font-serif text-base text-espresso">NRI “Send Home” Gifting</h3>
                  <p className="text-sm text-taupe font-light mt-0.5 leading-relaxed">
                    Living abroad? Order for parents or loved ones in Kalol, Gandhinagar, or West
                    Ahmedabad with a handwritten card, parchment ribbon wrap, and WhatsApp delivery
                    confirmation photo.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Quick-Order Card */}
            <div className="bg-parchment border border-sand p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                  Fastest Way to Order
                </span>
                <span className="text-xs text-taupe">{BRAND.whatsappDisplay}</span>
              </div>
              <p className="font-serif text-xl text-espresso leading-snug">
                Direct WhatsApp Concierge
              </p>
              <a
                href={quickOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-terracotta text-alabaster text-xs uppercase tracking-[0.16em] font-medium hover:bg-terracotta-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-parchment/70 border border-sand p-7 sm:p-10 shadow-card"
          >
            <h3 className="font-serif text-2xl sm:text-[28px] text-espresso mb-2">
              Pre-Order &amp; Gifting Inquiry
            </h3>
            <p className="text-sm text-taupe font-light mb-7 leading-relaxed">
              Submit your preferences below to generate a structured WhatsApp message for bulk
              family orders, custom hampers, or NRI deliveries.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-name"
                    className="block text-[11px] uppercase tracking-[0.16em] text-espresso font-medium"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setSubmittedUrl(null);
                    }}
                    placeholder="e.g., Meera Patel"
                    className="w-full bg-alabaster border border-sand px-4 py-3 text-sm text-espresso placeholder:text-taupe/55 focus:outline-none focus:border-terracotta transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-city"
                    className="block text-[11px] uppercase tracking-[0.16em] text-espresso font-medium"
                  >
                    Delivery / Pickup Zone
                  </label>
                  <select
                    id="inquiry-city"
                    value={city}
                    onChange={(event) => {
                      setCity(event.target.value);
                      setSubmittedUrl(null);
                    }}
                    className="w-full bg-alabaster border border-sand px-4 py-3 text-sm text-espresso focus:outline-none focus:border-terracotta transition-colors"
                  >
                    <option value="Kalol">Kalol (Dispatch or Pickup)</option>
                    <option value="Gandhinagar">Gandhinagar</option>
                    <option value="West Ahmedabad">West Ahmedabad</option>
                    <option value="NRI Send Home (Kalol/Gandhinagar/Ahmedabad)">
                      NRI “Send Home” Gifting
                    </option>
                    <option value="Other Gujarat City">Other City Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-interest"
                  className="block text-[11px] uppercase tracking-[0.16em] text-espresso font-medium"
                >
                  Preferred Selection
                </label>
                <select
                  id="inquiry-interest"
                  value={interest}
                  onChange={(event) => {
                    setInterest(event.target.value);
                    setSubmittedUrl(null);
                  }}
                  className="w-full bg-alabaster border border-sand px-4 py-3 text-sm text-espresso focus:outline-none focus:border-terracotta transition-colors"
                >
                  <option value="The Winter Trio Hamper">The Winter Trio Hamper (600g / 750g)</option>
                  <option value="Adadiya Pak">Adadiya Pak (200g / 500g / 1kg)</option>
                  <option value="Salam Pak">Salam Pak (200g / 500g)</option>
                  <option value="Khajur Pak">Khajur Pak (200g / 500g / 1kg)</option>
                  <option value="Custom Family Assortment">Custom Family Assortment</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-notes"
                  className="block text-[11px] uppercase tracking-[0.16em] text-espresso font-medium"
                >
                  Quantities, Sweetener Preference or Gift Note
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={4}
                  value={notes}
                  onChange={(event) => {
                    setNotes(event.target.value);
                    setSubmittedUrl(null);
                  }}
                  placeholder="Share preferred weight, dietary/nut notes, or a short message to handwrite for your family..."
                  className="w-full bg-alabaster border border-sand px-4 py-3 text-sm text-espresso placeholder:text-taupe/55 focus:outline-none focus:border-terracotta transition-colors resize-y"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-espresso text-alabaster text-xs uppercase tracking-[0.16em] font-medium hover:bg-terracotta transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Prepare WhatsApp Inquiry</span>
                </button>
                <p className="text-xs text-taupe font-light">
                  Zero spam — prepares a message directly for you to review &amp; send.
                </p>
              </div>
            </form>

            {submittedUrl && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 bg-alabaster border border-gold p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-espresso">Your inquiry is ready.</p>
                  <p className="text-xs text-taupe mt-0.5">
                    Tap below to send it directly to Sattva Pak on WhatsApp.
                  </p>
                </div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-terracotta text-alabaster text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-terracotta-dark transition-colors shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Send on WhatsApp</span>
                </a>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
