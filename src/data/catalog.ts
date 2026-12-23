export interface WeightOption {
  label: string;
  grams: number;
  priceInr: number;
  note?: string;
}

export interface Product {
  id: string;
  name: string;
  gujaratiSubtitle: string;
  batchCode: string;
  category: string;
  badge?: string;
  description: string;
  image: string;
  imageAlt: string;
  sweetenerTag: string;
  weights: WeightOption[];
  ingredientLedger: {
    keyIngredients: string[];
    sweetenerNote: string;
    storageGuidance: string;
    culinaryNote: string;
  };
}

export interface StoryPillar {
  number: string;
  title: string;
  summary: string;
}

export interface PackagingItem {
  id: string;
  title: string;
  caption: string;
  detail: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const STORY_PILLARS: StoryPillar[] = [
  {
    number: '01',
    title: 'Low / Zero Refined Sugar',
    summary:
      'Rooted in real sweetness — sun-dried Medjool & black dates, gentle organic desi jaggery, or completely unrefined fruit binding. Never cloying syrup.',
  },
  {
    number: '02',
    title: 'Pure Ghee & Whole Spices',
    summary:
      'Slow-roasted in generous small pours of pure cow ghee with freshly pounded black cardamom, nutmeg, dry ginger, cinnamon, and whole tree nuts.',
  },
  {
    number: '03',
    title: 'Numbered Weekly Batches',
    summary:
      'Crafted by hand in a dedicated 1–2 person home kitchen in Kalol. Each box carries its batch number and roasting date — never warehouse-aged.',
  },
];

export const KITCHEN_RHYTHM = [
  {
    days: 'Mon – Wed',
    stage: 'Pre-Orders Open',
    detail: 'Reserve your jars and hampers on WhatsApp before the weekly ingredient roast begins.',
  },
  {
    days: 'Thu – Fri',
    stage: 'Hand-Cooked in Small Pours',
    detail: 'Whole nuts roasted, spices freshly pounded, and pak set overnight in parchment-lined trays.',
  },
  {
    days: 'Sat – Sun',
    stage: 'Local Dispatch & Pickup',
    detail: 'Doorstep runs across Kalol, Gandhinagar & West Ahmedabad, plus Kalol kitchen pickup.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'adadiya-pak',
    name: 'Adadiya Pak',
    gujaratiSubtitle: 'અડદિયા પાક · Heritage Winter Roast',
    batchCode: 'SP–01',
    category: 'Signature Classic',
    badge: 'House Favorite',
    description:
      'Coarse urad dal flour slowly darkened in pure ghee until deeply nutty, folded with golden edible gum, whole roasted almonds, and freshly ground warming spices.',
    image: './images/adadiya-pak.jpg',
    imageAlt: 'Artisanal ghee-roasted Adadiya Pak squares topped with slivered pistachios on parchment-lined ceramic plate',
    sweetenerTag: 'Low Desi Jaggery',
    weights: [
      { label: '200g', grams: 200, priceInr: 420, note: 'Tasting Jar' },
      { label: '500g', grams: 500, priceInr: 980, note: 'Family Box' },
      { label: '1kg', grams: 1000, priceInr: 1850, note: 'Winter Reserve' },
    ],
    ingredientLedger: {
      keyIngredients: [
        'Coarse stone-milled urad dal flour',
        'Pure cow ghee',
        'Edible gum (gundar)',
        'Roasted almonds, pistachios & cashews',
        'Ganthoda, dry ginger (sunth), black cardamom, nutmeg & cinnamon',
      ],
      sweetenerNote:
        'Lightly sweetened with minimal organic desi jaggery — zero refined white sugar and roughly half the sweetness of conventional mithai.',
      storageGuidance:
        'Store in an airtight glass jar at cool ambient room temperature away from direct sunlight. Best enjoyed within 30 days. Never refrigerate; gently warm a piece if winter mornings firm the ghee.',
      culinaryNote:
        'Traditionally enjoyed one small piece with warm milk on crisp Gujarat winter mornings.',
    },
  },
  {
    id: 'salam-pak',
    name: 'Salam Pak',
    gujaratiSubtitle: 'સાલમ પાક · Whole-Spice & Nut Reserve',
    batchCode: 'SP–02',
    category: 'Traditional Reserve',
    badge: 'Small Allocation',
    description:
      'Our most intricate cold-season confection — dense, aromatic, and deeply spiced with slow-pounded winter botanicals, melon seeds, dry coconut, and golden ghee.',
    image: './images/salam-pak.jpg',
    imageAlt: 'Golden-amber Salam Pak squares studded with edible gum crystals, melon seeds, and saffron strands',
    sweetenerTag: 'Minimal Unrefined Jaggery',
    weights: [
      { label: '200g', grams: 200, priceInr: 560, note: 'Apothecary Box' },
      { label: '500g', grams: 500, priceInr: 1320, note: 'Heirloom Tin' },
    ],
    ingredientLedger: {
      keyIngredients: [
        'Salam panja (traditional culinary root flour)',
        'Pure cow ghee & edible gum (gundar)',
        'Dry coconut (kopra), melon seeds (magaj), poppy seeds',
        'Almonds, pistachios & saffron strands',
        'Black pepper, clove, mace, green & black cardamom, dry ginger',
      ],
      sweetenerNote:
        'Bound lightly with unrefined jaggery so the toasted nuttiness and aromatic warming spice blend remain the leading flavor notes.',
      storageGuidance:
        'Keep tightly sealed in a cool, dry cupboard at ambient temperature. Best enjoyed within 25–30 days with a dry brass or steel spoon.',
      culinaryNote:
        'Crafted strictly as a traditional seasonal culinary delicacy in small numbered allocations.',
    },
  },
  {
    id: 'khajur-pak',
    name: 'Khajur Pak',
    gujaratiSubtitle: 'ખજૂર પાક · Date & Roasted Nut Roll',
    batchCode: 'SP–03',
    category: 'Zero Added Sugar',
    badge: 'Zero Added Sugar',
    description:
      'Glossy, soft-fudged seedless black dates folded gently in ghee with generous toasted almonds, cashews, walnuts, figs, and a subtle whisper of cardamom and poppy seeds.',
    image: './images/khajur-pak.jpg',
    imageAlt: 'Deep-mahogany Khajur Pak date squares packed with roasted almonds, cashews, walnuts, and poppy seeds',
    sweetenerTag: '100% Date-Sweetened',
    weights: [
      { label: '200g', grams: 200, priceInr: 390, note: 'Everyday Jar' },
      { label: '500g', grams: 500, priceInr: 920, note: 'Sharing Box' },
      { label: '1kg', grams: 1000, priceInr: 1750, note: 'Pantry Reserve' },
    ],
    ingredientLedger: {
      keyIngredients: [
        'Seedless soft black & Medjool dates',
        'Roasted almonds, cashews, walnuts & pistachios',
        'Dried figs (anjeer) & toasted white poppy seeds (khus khus)',
        'Pure cow ghee (light finishing fold)',
        'Freshly crushed green cardamom & grated nutmeg',
      ],
      sweetenerNote:
        'Zero refined sugar and zero added jaggery — sweetened solely by the natural fruit density of carefully selected whole dates.',
      storageGuidance:
        'Store in a cool, dry place in an airtight container for up to 35 days. Keep away from humidity and direct stove heat.',
      culinaryNote:
        'A clean, naturally sweet square suited for afternoon tea, travel pouches, and thoughtful family gifting.',
    },
  },
  {
    id: 'winter-trio-hamper',
    name: 'The Winter Trio Hamper',
    gujaratiSubtitle: 'શિયાળુ ભેટ · Curated Gift Edition',
    batchCode: 'SP–TRIO',
    category: 'Gifting Edition',
    badge: 'Ideal for NRI Gifting',
    description:
      'An heirloom matte cotton box lined with unbleached parchment compartments bringing together Adadiya Pak, Salam Pak, and Khajur Pak — complete with a handwritten tasting card.',
    image: './images/trio-showcase.jpg',
    imageAlt: 'Overhead view of Sattva Pak The Winter Trio Hamper with three parchment-lined compartments',
    sweetenerTag: 'Assorted Low / Zero Sugar',
    weights: [
      { label: '600g Box', grams: 600, priceInr: 1450, note: '3 × 200g Compartments' },
      { label: '750g Box', grams: 750, priceInr: 1790, note: '3 × 250g Gift Edition' },
    ],
    ingredientLedger: {
      keyIngredients: [
        'Adadiya Pak (equal third)',
        'Salam Pak (equal third)',
        'Khajur Pak (equal third)',
        'Includes printed Ingredient Ledger & custom handwritten gift note',
      ],
      sweetenerNote:
        'Combines two low-jaggery heritage spice roasts with one zero-added-sugar date & nut confection inside a single giftable box.',
      storageGuidance:
        'Each compartment is individually lined in food-grade parchment inside a rigid keepsake box. Enjoy within 25–30 days in a cool, dry cupboard.',
      culinaryNote:
        'Popular for NRIs sending a warm winter box home to parents in Kalol, Gandhinagar, and West Ahmedabad.',
    },
  },
];

export const PACKAGING_GALLERY: PackagingItem[] = [
  {
    id: 'crest-emblem',
    title: 'Sattva Pak Crest & Emblem',
    caption: 'Minimalist terracotta and antique gold monogram inspired by botanical spice geometry.',
    detail:
      'Stamped across every keepsake ribbon, tasting card, and numbered batch seal leaving our Kalol kitchen.',
    image: './images/logo.png',
    alt: 'Sattva Pak minimalist terracotta and antique gold crest logo on warm alabaster background',
    aspectClass: 'aspect-square',
  },
  {
    id: 'adadiya-box-cover',
    title: 'Adadiya Pak Box Cover',
    caption: 'Matte cotton-paper exterior framed with fine antique gold and deep terracotta linework.',
    detail:
      'Designed to feel understated and timeless — closer to an heirloom pantry edition than a glossy festive box.',
    image: './images/adadiya-cover.jpg',
    alt: 'Sattva Pak Adadiya Pak rigid matte box cover resting on parchment linen with whole spices',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'parchment-jars',
    title: 'Parchment-Lined Compartments & Brass-Lid Jars',
    caption: 'Unbleached parchment dividers paired with reusable glass apothecary jars and brushed brass lids.',
    detail:
      'Thoughtfully layered to preserve aroma, cushion fragile edges during local dispatch, and elevate gifting.',
    image: './images/trio-showcase.jpg',
    alt: 'Overhead showcase of open Sattva Pak gift box with parchment compartments and brass-lid glass jars',
    aspectClass: 'aspect-[4/3]',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How should I store Sattva Pak?',
    answer:
      'Keep each box or jar sealed at cool ambient room temperature away from direct sunlight and moisture. Avoid refrigeration, which can harden pure ghee and mute aromatic spices. Best enjoyed within 25–35 days depending on the variety.',
  },
  {
    question: 'Do you ship outside Kalol, Gandhinagar & West Ahmedabad?',
    answer:
      'Our regular weekend dispatch covers Kalol, Gandhinagar, and West Ahmedabad. For other Gujarat cities or carefully packed domestic transit, message us on WhatsApp so we can confirm weather conditions and courier timing.',
  },
  {
    question: 'How does NRI "Send Home" gifting work?',
    answer:
      'Message us with your parents’ or family’s delivery address in Kalol, Gandhinagar, or Ahmedabad, your preferred hamper weight, and a short handwritten note. We handle batch allocation, parchment gifting wrap, and doorstep coordination.',
  },
  {
    question: 'Are these prepared with refined sugar or preservatives?',
    answer:
      'No. We use zero preservatives, zero artificial colors, and zero refined white sugar. Khajur Pak is sweetened strictly by dates, while Adadiya and Salam Pak use minimal organic desi jaggery.',
  },
];
