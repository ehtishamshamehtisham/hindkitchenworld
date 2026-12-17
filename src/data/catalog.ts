export interface CategoryItem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  badge: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  collectionSlug: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
  stockCount: number;
  leadTime: string;
  powerType: "Electric" | "Gas" | "Manual / SS304";
  material: string;
  dimensions: string;
  warranty: string;
  shortDescription: string;
  features: string[];
  specs: Record<string, string>;
  thumbnail?: string;
  images?: string[];
  isCustom?: boolean;
  featured?: boolean;
}

export interface CollectionItem {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  targetAudience: string;
  benefits: string[];
}

export const CATEGORIES: CategoryItem[] = [
  {
    slug: "bakery-equipment",
    name: "Bakery Equipment",
    tagline: "Deck ovens, rotary ovens, bread slicers & waffle makers",
    description:
      "Heavy-duty commercial baking equipment engineered for artisan bakeries, patisseries, and high-volume central commissaries.",
    highlights: ["Even thermal distribution", "SS-304 food-grade chambers", "Digital PID temperature control"],
    badge: "Bestselling Line",
  },
  {
    slug: "commercial-ovens",
    name: "Commercial Ovens",
    tagline: "Stone-base pizza ovens, convection & multi-deck ovens",
    description:
      "High-output gas and electric commercial ovens calibrated for consistent roasting, pizza baking, and multi-tray restaurant service.",
    highlights: ["Rapid heat recovery", "Stone hearth & steam options", "Insulated viewing doors"],
    badge: "Heavy Duty",
  },
  {
    slug: "cooking-equipment",
    name: "Cooking Equipment",
    tagline: "North Indian ranges, Chinese ranges, tandoors, fryers & rice cookers",
    description:
      "Modular cooking line equipment built for continuous 16-hour commercial kitchen shifts across hotels, QSRs, and catering units.",
    highlights: ["Cast-iron burners", "Flame-failure safety valves", "Heavy-gauge SS-304 construction"],
    badge: "Hot Line",
  },
  {
    slug: "dough-preparation",
    name: "Dough Preparation",
    tagline: "Spiral mixers, planetary mixers, dough kneaders, grinders & chapathi makers",
    description:
      "High-torque dough and food processing machinery designed for bakeries, restaurants, central kitchens, and industrial catering.",
    highlights: ["Dual-speed copper motors", "Safety bowl interlocks", "SS-304 food-contact parts"],
    badge: "High Torque",
  },
  {
    slug: "food-display-equipment",
    name: "Food Display Equipment",
    tagline: "Bakery displays, bain-maries, curry counters, freezers & cold storage",
    description:
      "Front-of-house merchandising showcases, hot bain-maries, street-food counters, and commercial refrigeration systems.",
    highlights: ["LED shelf illumination", "Toughened clear glass", "Precise hot & cold holding"],
    badge: "Front of House",
  },
  {
    slug: "stainless-steel-equipment",
    name: "Stainless Steel Equipment",
    tagline: "Work tables, dining tables, storage racks, pot racks & trolleys",
    description:
      "Custom-fabricated 16/18-gauge AISI 304 stainless steel fabrication built to hygienic FSSAI and HACCP kitchen standards.",
    highlights: ["16-gauge SS-304 tops", "Reinforced undershelves", "Sanitary argon TIG welds"],
    badge: "Custom Fab",
  },
  {
    slug: "shawarma-machines",
    name: "Shawarma Machines",
    tagline: "Shawarma rotisseries, Al Faham grills, chicken grills & barbeques",
    description:
      "Precision vertical broilers, charcoal/gas Al Faham roasters, and multi-bird grill machines built for high-throughput QSRs.",
    highlights: ["Independent burner zones", "Heavy-duty spit motor", "Removable grease drip tray"],
    badge: "QSR Favorite",
  },
  {
    slug: "sinks-wash-stations",
    name: "Sinks & Wash Stations",
    tagline: "Single, double & triple sinks, hand-wash stations & dish landing tables",
    description:
      "Deep-drawn seamless stainless steel scullery sinks, pre-rinse dish landing tables, and hygiene hand-wash stations.",
    highlights: ["Deep seamless bowls", "Integral backsplash", "Drainboard & pre-rinse ready"],
    badge: "Hygiene Grade",
  },
  {
    slug: "chinese-fast-food-equipment",
    name: "Chinese & Fast Food Equipment",
    tagline: "Chinese wok ranges, fast-food counters, stockpot burners & street-food stations",
    description:
      "High-flame Chinese wok ranges, fast-food serving counters, and compact QSR prep stations engineered for rapid stir-fry and street-food service.",
    highlights: ["High-BTU wok burners", "Water-cooled SS-304 deck", "Heavy cast-iron wok rings"],
    badge: "Wok & QSR",
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    slug: "cloud-kitchen-starter-pack",
    name: "Cloud Kitchen Starter Pack",
    subtitle: "Compact, high-efficiency line for 250–500 sq. ft. kitchens",
    description:
      "Curated essential equipment bundle covering hot cooking, prep tables, exhaust, and dishwashing for fast cloud-kitchen launches.",
    targetAudience: "Delivery-first brands & QSR startups",
    benefits: ["12% bundle savings", "7-day dispatch ready", "Single-phase & LPG options"],
  },
  {
    slug: "artisan-bakery-suite",
    name: "Artisan Bakery Suite",
    subtitle: "Complete mixing, proofing, and stone-deck baking workflow",
    description:
      "Matched planetary mixers, spiral kneaders, bread slicers, and stone-hearth deck ovens for consistent daily bakes.",
    targetAudience: "Boutique bakeries, cafes & patisseries",
    benefits: ["Matched tray sizing (400x600mm)", "Steam-ready deck ovens", "Front display pairing"],
  },
  {
    slug: "hotel-banquet-heavy-duty",
    name: "Hotel & Banquet Heavy Duty",
    subtitle: "High-capacity bulk cooking and stainless scullery systems",
    description:
      "Built for 500+ covers per service with Indian & Chinese ranges, bain-maries, triple-bowl wash stations, and custom trolleys.",
    targetAudience: "Hotels, resorts, hospitals & industrial canteens",
    benefits: ["16-gauge SS-304 fabrication", "On-site CAD layout support", "AMC coverage eligible"],
  },
  {
    slug: "qsr-shawarma-grill-line",
    name: "QSR Shawarma & Grill Line",
    subtitle: "High-margin vertical grills, fryers & refrigerated prep counters",
    description:
      "Everything needed to run a fast-moving shawarma, Al Faham, chaat, and fast-food outlet with compact footprint.",
    targetAudience: "Fast-casual restaurants & food court kiosks",
    benefits: ["Ceramic infrared burners", "Under-counter cold prep", "Easy daily sanitation"],
  },
  {
    slug: "patisserie-lamination-suite",
    name: "High-Volume Patisserie & Lamination Line",
    subtitle: "Matched 16-tray rotary rack oven, honed marble lamination table, and precision humidity proofer",
    description:
      "Complete patisserie and viennoiserie configuration engineered for laminated pastries, croissants, and high-volume dessert production.",
    targetAudience: "Patisseries, viennoiserie bakeries & hotel pastry kitchens",
    benefits: ["16 Trays / Batch capacity", "30mm Honed Marble surface", "Electric / Diesel 32 kW"],
  },
];

const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.name]));

type ProductSeed = {
  sku: string;
  name: string;
  categorySlug: string;
  collectionSlug: string;
  price: number;
  powerType: "Electric" | "Gas" | "Manual / SS304";
  dimensions: string;
  shortDescription: string;
  material?: string;
  inStock?: boolean;
  featured?: boolean;
  images?: string[];
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function buildProduct(seed: ProductSeed, index: number): ProductItem {
  const categoryName = CATEGORY_MAP[seed.categorySlug] || "Commercial Equipment";
  const inStock = seed.inStock ?? true;
  return {
    id: `prod-${index + 1}`,
    slug: slugify(seed.name),
    sku: seed.sku,
    name: seed.name,
    categorySlug: seed.categorySlug,
    categoryName,
    collectionSlug: seed.collectionSlug,
    price: seed.price,
    inStock,
    stockCount: inStock ? 6 + ((index * 3) % 18) : 0,
    leadTime: inStock ? "Dispatches in 2–5 business days" : "Made to order (10–15 business days)",
    powerType: seed.powerType,
    material: seed.material || "AISI 304 Food-Grade Stainless Steel",
    dimensions: seed.dimensions,
    warranty: seed.powerType === "Manual / SS304" ? "36 Months Structural Warranty" : "12 Months Warranty",
    shortDescription: seed.shortDescription,
    features: [
      `Engineered with ${seed.material || "heavy-gauge AISI 304 stainless steel"}`,
      "Built for continuous commercial kitchen shifts",
      "Easy-clean sanitary finish compliant with FSSAI standards",
    ],
    specs: {
      "Category": categoryName,
      "Power / Fuel": seed.powerType,
      "Dimensions": seed.dimensions,
      "Construction": seed.material || "AISI 304 Stainless Steel",
    },
    featured: seed.featured,
    images: seed.images,
  };
}

const PRODUCT_SEEDS: ProductSeed[] = [
  // === BAKERY EQUIPMENT & OVENS (Image 1) ===
  {
    sku: "HKW-BK-002",
    name: "Double Deck Oven",
    categorySlug: "bakery-equipment",
    collectionSlug: "artisan-bakery-suite",
    price: 89500,
    powerType: "Electric",
    dimensions: "1310 x 850 x 1280 mm",
    shortDescription:
      "Two-chamber commercial deck oven on a heavy tubular stand, engineered for uniform heat distribution across breads, buns, cakes, and pastries.",
    featured: true,
    images: [
      "/images/products/double-deck-oven-1.jpg",
      "/images/products/double-deck-oven-2.jpg",
      "/images/products/double-deck-oven-3.jpg",
      "/images/products/double-deck-oven-4.jpg",
      "/images/products/double-deck-oven-5.jpg",
    ],
  },
  {
    sku: "HKW-BK-003",
    name: "Single Deck Oven",
    categorySlug: "bakery-equipment",
    collectionSlug: "artisan-bakery-suite",
    price: 48500,
    powerType: "Electric",
    dimensions: "1310 x 850 x 640 mm",
    shortDescription:
      "Compact countertop single-deck baking oven ideal for boutique cafes, patisseries, and start-up bakeries requiring precise top/bottom heat control.",
    images: [
      "/images/products/single-deck-oven-1.jpg",
      "/images/products/single-deck-oven-2.jpg",
      "/images/products/single-deck-oven-3.jpg",
      "/images/products/single-deck-oven-4.jpg",
      "/images/products/single-deck-oven-5.jpg",
    ],
  },
  {
    sku: "HKW-BK-004",
    name: "Rotary Oven",
    categorySlug: "bakery-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 495000,
    powerType: "Gas",
    dimensions: "1850 x 2150 x 2450 mm",
    shortDescription:
      "High-capacity rotating rack bakery oven with automated steam injection and uniform forced-air circulation for industrial bread and rusk production.",
    inStock: false,
    images: [
      "/images/products/rotary-oven-1.jpg",
      "/images/products/rotary-oven-2.jpg",
      "/images/products/rotary-oven-3.jpg",
      "/images/products/rotary-oven-4.jpg",
      "/images/products/rotary-oven-5.jpg",
    ],
  },
  {
    sku: "HKW-BK-005",
    name: "Bread Slicer",
    categorySlug: "bakery-equipment",
    collectionSlug: "artisan-bakery-suite",
    price: 34500,
    powerType: "Electric",
    dimensions: "650 x 700 x 760 mm",
    shortDescription:
      "High-speed commercial loaf slicer with precision-ground stainless steel blades for clean, uniform bread slices without crushing.",
    images: [
      "/images/products/bread-slicer-1.jpg",
      "/images/products/bread-slicer-2.jpg",
      "/images/products/bread-slicer-3.jpg",
      "/images/products/bread-slicer-4.jpg",
      "/images/products/bread-slicer-5.jpg",
    ],
  },
  {
    sku: "HKW-DP-006",
    name: "Dough Mixer",
    categorySlug: "dough-preparation",
    collectionSlug: "artisan-bakery-suite",
    price: 42500,
    powerType: "Electric",
    dimensions: "780 x 520 x 860 mm",
    shortDescription:
      "Tilting-bowl heavy-duty arm dough kneader designed for consistent mixing of chapathi, naan, parotta, and bakery dough batches.",
    featured: true,
    images: [
      "/images/products/dough-mixer-1.jpg",
      "/images/products/dough-mixer-2.jpg",
      "/images/products/dough-mixer-3.jpg",
      "/images/products/dough-mixer-4.jpg",
      "/images/products/dough-mixer-5.jpg",
    ],
  },
  {
    sku: "HKW-DP-007",
    name: "Planetary Mixer",
    categorySlug: "dough-preparation",
    collectionSlug: "artisan-bakery-suite",
    price: 46500,
    powerType: "Electric",
    dimensions: "530 x 440 x 780 mm",
    shortDescription:
      "Three-speed gear-driven commercial planetary mixer supplied with stainless steel bowl, wire whisk, flat beater, and dough hook.",
    images: [
      "/images/products/planetary-mixer-1.jpg",
      "/images/products/planetary-mixer-2.jpg",
      "/images/products/planetary-mixer-3.jpg",
    ],
  },
  {
    sku: "HKW-DP-008",
    name: "Spiral Mixer",
    categorySlug: "dough-preparation",
    collectionSlug: "artisan-bakery-suite",
    price: 78500,
    powerType: "Electric",
    dimensions: "540 x 880 x 980 mm",
    shortDescription:
      "Dual-speed spiral dough kneader with rotating stainless bowl and safety guard interlock for artisan bread and high-hydration pizza dough.",
    featured: true,
    images: [
      "/images/products/spiral-mixer-1.jpg",
      "/images/products/spiral-mixer-2.jpg",
      "/images/products/spiral-mixer-3.jpg",
      "/images/products/spiral-mixer-4.jpg",
      "/images/products/spiral-mixer-5.jpg",
    ],
  },
  {
    sku: "HKW-CK-009",
    name: "Deep Fat Fryer (Electric)",
    categorySlug: "cooking-equipment",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 22500,
    powerType: "Electric",
    dimensions: "580 x 480 x 370 mm",
    shortDescription:
      "Twin-tank commercial electric deep fryer with removable stainless oil vats, swing-up heating heads, and fast thermal recovery for fries and snacks.",
    images: [
      "/images/products/deep-fat-fryer-electric-1.jpg",
      "/images/products/deep-fat-fryer-electric-2.jpg",
      "/images/products/deep-fat-fryer-electric-3.jpg",
      "/images/products/deep-fat-fryer-electric-4.jpg",
    ],
  },
  {
    sku: "HKW-OV-010",
    name: "Double Deck Pizza Oven",
    categorySlug: "commercial-ovens",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 39500,
    powerType: "Electric",
    dimensions: "560 x 520 x 440 mm",
    shortDescription:
      "Compact twin-chamber commercial pizza and sandwich grill oven with independent thermostatic dials and heavy-duty heating elements.",
    images: [
      "/images/products/double-deck-pizza-oven-1.jpg",
      "/images/products/double-deck-pizza-oven-2.jpg",
      "/images/products/double-deck-pizza-oven-3.jpg",
      "/images/products/double-deck-pizza-oven-4.jpg",
      "/images/products/double-deck-pizza-oven-5.jpg",
    ],
  },
  {
    sku: "HKW-BK-011",
    name: "Waffle Maker",
    categorySlug: "bakery-equipment",
    collectionSlug: "artisan-bakery-suite",
    price: 16500,
    powerType: "Electric",
    dimensions: "500 x 380 x 260 mm",
    shortDescription:
      "Twin-head commercial Belgian waffle baker featuring non-stick cast plates, rotary temperature control, and stainless drip chassis.",
    images: [
      "/images/products/waffle-maker-1.jpg",
      "/images/products/waffle-maker-2.jpg",
      "/images/products/waffle-maker-3.jpg",
      "/images/products/waffle-maker-4.jpg",
      "/images/products/waffle-maker-5.jpg",
    ],
  },
  {
    sku: "HKW-OV-012",
    name: "Double Deck Stone Base Pizza Oven",
    categorySlug: "commercial-ovens",
    collectionSlug: "artisan-bakery-suite",
    price: 54000,
    powerType: "Electric",
    dimensions: "880 x 650 x 720 mm",
    shortDescription:
      "Dual-deck cordierite stone-base commercial pizza oven delivering crisp authentic crusts up to 350°C with viewing windows and chamber lighting.",
    featured: true,
    images: [
      "/images/products/double-deck-stone-base-pizza-oven-1.jpg",
      "/images/products/double-deck-stone-base-pizza-oven-2.jpg",
      "/images/products/double-deck-stone-base-pizza-oven-3.jpg",
      "/images/products/double-deck-stone-base-pizza-oven-4.jpg",
      "/images/products/double-deck-stone-base-pizza-oven-5.jpg",
    ],
  },
  {
    sku: "HKW-DP-013",
    name: "Wet Grinder",
    categorySlug: "dough-preparation",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 28500,
    powerType: "Electric",
    dimensions: "580 x 460 x 820 mm",
    shortDescription:
      "Tilting granite-stone commercial wet grinder engineered for smooth idli, dosa, and vada batter grinding in bulk hotel and canteen kitchens.",
    images: [
      "/images/products/wet-grinder-1.jpg",
      "/images/products/wet-grinder-2.jpg",
      "/images/products/wet-grinder-3.jpg",
      "/images/products/wet-grinder-4.jpg",
    ],
  },
  {
    sku: "HKW-DP-014",
    name: "Pulverizer",
    categorySlug: "dough-preparation",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 36500,
    powerType: "Electric",
    dimensions: "620 x 480 x 1050 mm",
    shortDescription:
      "High-RPM stainless steel spice, masala, and dry grain pulverizer with interchangeable mesh sieves and easy-clean front door.",
    images: [
      "/images/products/pulverizer-1.jpg",
      "/images/products/pulverizer-2.jpg",
      "/images/products/pulverizer-3.jpg",
    ],
  },
  {
    sku: "HKW-DP-015",
    name: "Vegetable Cutter",
    categorySlug: "dough-preparation",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 31000,
    powerType: "Electric",
    dimensions: "520 x 310 x 540 mm",
    shortDescription:
      "Multi-disc commercial vegetable processor for high-volume slicing, dicing, grating, and julienne prep in central kitchens.",
    images: [
      "/images/products/vegetable-cutter-1.jpg",
      "/images/products/vegetable-cutter-2.jpg",
      "/images/products/vegetable-cutter-3.jpg",
      "/images/products/vegetable-cutter-4.jpg",
    ],
  },
  {
    sku: "HKW-DP-016",
    name: "Potato Peeler",
    categorySlug: "dough-preparation",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 29500,
    powerType: "Electric",
    dimensions: "500 x 500 x 880 mm",
    shortDescription:
      "Abrasive-drum commercial potato and root-vegetable peeler with built-in water inlet and peel trap for rapid bulk prep.",
    images: [
      "/images/products/potato-peeler-1.jpg",
      "/images/products/potato-peeler-2.jpg",
      "/images/products/potato-peeler-3.jpg",
      "/images/products/potato-peeler-4.jpg",
    ],
  },
  {
    sku: "HKW-FD-017",
    name: "Tea Counter",
    categorySlug: "food-display-equipment",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 32500,
    powerType: "Gas",
    dimensions: "1200 x 650 x 2100 mm",
    shortDescription:
      "Canopy-style stainless steel commercial tea and coffee service kiosk with insulated boiler recess, cup storage, and illuminated fascia.",
    images: [
      "/images/products/tea-counter-1.jpg",
      "/images/products/tea-counter-2.jpg",
      "/images/products/tea-counter-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-018",
    name: "Chat Counter",
    categorySlug: "food-display-equipment",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 44500,
    powerType: "Manual / SS304",
    dimensions: "1500 x 700 x 2150 mm",
    shortDescription:
      "Front-of-house stainless steel chaat and snack serving counter with glass sneeze guard, GN pan wells, and overhead canopy lighting.",
    images: [
      "/images/products/chaat-counter-1.jpg",
      "/images/products/chaat-counter-2.jpg",
      "/images/products/chaat-counter-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-019",
    name: "Chinese Fast Food Counter",
    categorySlug: "chinese-fast-food-equipment",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 41500,
    powerType: "Gas",
    dimensions: "1500 x 700 x 1950 mm",
    shortDescription:
      "Compact street-food and food-court Chinese fast food display and wok prep counter with glass showcase shelves and under-storage.",
    images: [
      "/images/products/chinese-fast-food-counter-1.jpg",
      "/images/products/chinese-fast-food-counter-2.jpg",
      "/images/products/chinese-fast-food-counter-3.jpg",
    ],
  },
  {
    sku: "HKW-SH-020",
    name: "Shawarma",
    categorySlug: "shawarma-machines",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 68500,
    powerType: "Gas",
    dimensions: "1500 x 700 x 1450 mm",
    shortDescription:
      "Combo curved-glass display counter integrating a vertical shawarma roaster and motorized multi-bird chicken grill for high-visibility outlets.",
    images: [
      "/images/products/shawarma-1.jpg",
      "/images/products/shawarma-2.jpg",
      "/images/products/shawarma-3.jpg",
      "/images/products/shawarma-4.jpg",
    ],
  },

  // === COOKING EQUIPMENTS (Image 2) ===
  {
    sku: "HKW-CK-021",
    name: "3 Burner North Indian Range",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 44500,
    powerType: "Gas",
    dimensions: "1800 x 750 x 850+300 mm",
    shortDescription:
      "Heavy-duty three-burner Indian cooking range with high-BTU cast iron pan supports, splashback shelf, and undershelf storage.",
    featured: true,
    images: [
      "/images/products/3-burner-north-indian-range-1.jpg",
      "/images/products/3-burner-north-indian-range-2.jpg",
      "/images/products/3-burner-north-indian-range-3.jpg",
      "/images/products/3-burner-north-indian-range-4.jpg",
    ],
  },
  {
    sku: "HKW-CK-022",
    name: "2+1 Burner Chinese Range with Stockpot",
    categorySlug: "chinese-fast-food-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 48500,
    powerType: "Gas",
    dimensions: "1800 x 800 x 850+300 mm",
    shortDescription:
      "High-flame twin Chinese wok range integrated with a side stockpot burner, water cooling deck, and heavy cast-iron wok rings.",
    images: [
      "/images/products/2-1-burner-chinese-range-with-stockpot-1.jpg",
      "/images/products/2-1-burner-chinese-range-with-stockpot-2.jpg",
      "/images/products/2-1-burner-chinese-range-with-stockpot-3.jpg",
    ],
  },
  {
    sku: "HKW-CF-001",
    name: "Single Burner Chinese Range",
    categorySlug: "chinese-fast-food-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 28500,
    powerType: "Gas",
    dimensions: '30"X30"X32"+16"',
    shortDescription:
      "Heavy-duty single-burner Chinese wok range fabricated in SS-304 with cast-iron wok ring and backsplash.",
    images: ["/images/cat-chinese-fast-food.jpg"],
  },
  {
    sku: "HKW-CF-002",
    name: "2 Burner Chinese Range",
    categorySlug: "chinese-fast-food-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 42500,
    powerType: "Gas",
    dimensions: '48"X30"X32"+16"',
    shortDescription:
      "Twin high-flame Chinese wok range in 16G SS-304 with water cooling deck and heavy cast-iron trivets.",
    images: ["/images/cat-chinese-fast-food.jpg"],
  },
  {
    sku: "HKW-CF-003",
    name: "2+2 Burner Chinese Range",
    categorySlug: "chinese-fast-food-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 58500,
    powerType: "Gas",
    dimensions: '60"X30"X32"+16"',
    shortDescription:
      "2+2 burner Chinese wok & stockpot range engineered for high-output Indo-Chinese and QSR kitchens.",
    images: ["/images/cat-chinese-fast-food.jpg"],
  },
  {
    sku: "HKW-CF-004",
    name: "3 Burner Chinese Range",
    categorySlug: "chinese-fast-food-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 62500,
    powerType: "Gas",
    dimensions: '72"X30"X32"+16"',
    shortDescription:
      "Three-burner commercial Chinese wok range with integral 16-inch backsplash and brass pilot valves.",
    images: ["/images/cat-chinese-fast-food.jpg"],
  },
  {
    sku: "HKW-CF-005",
    name: "4 Burner Chinese Range",
    categorySlug: "chinese-fast-food-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 78500,
    powerType: "Gas",
    dimensions: '96"X30"X32"+16"',
    shortDescription:
      "Four-burner heavy-duty Chinese wok cooking line built for high-volume restaurant and banquet service.",
    images: ["/images/cat-chinese-fast-food.jpg"],
  },
  {
    sku: "HKW-CF-006",
    name: "3+2 Chinese Range",
    categorySlug: "chinese-fast-food-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 89500,
    powerType: "Gas",
    dimensions: '108"X30"X32"+16"',
    shortDescription:
      "3+2 burner industrial Chinese wok & stockpot range with 108-inch SS-304 deck and rear splash guard.",
    images: ["/images/cat-chinese-fast-food.jpg"],
  },
  {
    sku: "HKW-CK-023",
    name: "4 Burner Continental Range with Underdeck Electrical Oven",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 74500,
    powerType: "Gas",
    dimensions: "900 x 800 x 850+150 mm",
    shortDescription:
      "Modular four-burner continental gas cooking top paired with a full-size electric baking and roasting oven base.",
    featured: true,
    images: [
      "/images/products/4-burner-continental-range-with-underdeck-electrical-oven-1.jpg",
      "/images/products/4-burner-continental-range-with-underdeck-electrical-oven-2.jpg",
      "/images/products/4-burner-continental-range-with-underdeck-electrical-oven-3.jpg",
      "/images/products/4-burner-continental-range-with-underdeck-electrical-oven-4.jpg",
    ],
  },
  {
    sku: "HKW-CK-024",
    name: "5 Burner Biryani Range",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 21500,
    powerType: "Gas",
    dimensions: "750 x 750 x 550 mm",
    shortDescription:
      "Low-height heavy-gauge stainless steel biryani stove with five high-efficiency burners and individual control knobs engineered for large handi vessels.",
    images: [
      "/images/products/5-burner-biryani-range-1.jpg",
      "/images/products/5-burner-biryani-range-2.jpg",
      "/images/products/5-burner-biryani-range-3.jpg",
    ],
  },
  {
    sku: "HKW-CK-025",
    name: "Single Burner",
    categorySlug: "cooking-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 16500,
    powerType: "Gas",
    dimensions: "600 x 600 x 850 mm",
    shortDescription:
      "Compact single-burner commercial gas stove with cast-iron grid, pilot valve, and reinforced undershelf for tight kitchen bays.",
    images: [
      "/images/products/single-burner-1.jpg",
      "/images/products/single-burner-2.jpg",
      "/images/products/single-burner-3.jpg",
    ],
  },
  {
    sku: "HKW-CK-026",
    name: "Single Burner with Ring Type Grid",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 19500,
    powerType: "Gas",
    dimensions: "700 x 700 x 550 mm",
    shortDescription:
      "Heavy stockpot burner fitted with a circular cast-iron ring-type grid for stable round-bottom kadai and deg cooking.",
    images: [
      "/images/products/single-burner-with-ring-type-grid-1.jpg",
      "/images/products/single-burner-with-ring-type-grid-2.jpg",
      "/images/products/single-burner-with-ring-type-grid-3.jpg",
    ],
  },
  {
    sku: "HKW-CK-027",
    name: "2 Burner Bulk Cooking Range",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 29500,
    powerType: "Gas",
    dimensions: "1200 x 650 x 550 mm",
    shortDescription:
      "Low-profile twin-burner bulk cooking range built for large catering pots, dal boilers, and banquet prep.",
    images: [
      "/images/products/2-burner-bulk-cooking-range-1.jpg",
      "/images/products/2-burner-bulk-cooking-range-2.jpg",
      "/images/products/2-burner-bulk-cooking-range-3.jpg",
    ],
  },
  {
    sku: "HKW-CK-028",
    name: "Dum Biryani Range",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 24500,
    powerType: "Gas",
    dimensions: "750 x 750 x 500 mm",
    shortDescription:
      "Precision slow-heat dum biryani range with insulated top plate and controlled concentric burner for authentic aroma retention.",
    images: [
      "/images/products/dum-biryani-range-1.jpg",
      "/images/products/dum-biryani-range-2.jpg",
      "/images/products/dum-biryani-range-3.jpg",
    ],
  },
  {
    sku: "HKW-CK-029",
    name: "Tandoor Char Coal / Tandoor Gas",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 26500,
    powerType: "Gas",
    dimensions: '30" x 30" x 34" / 36" x 36" x 34"',
    shortDescription:
      "Square stainless steel commercial clay tandoor insulated with glass-wool, available in Electrical, Charcoal, and LPG Gas-fired configurations.",
    images: [
      "/images/products/tandoor-1.jpg",
      "/images/products/tandoor-2.jpg",
      "/images/products/tandoor-3.jpg",
    ],
  },
  {
    sku: "HKW-CK-030",
    name: "Hot Plate with Puffer",
    categorySlug: "cooking-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 34500,
    powerType: "Gas",
    dimensions: "1200 x 650 x 850 mm",
    shortDescription:
      "Combined mild-steel chapathi hot plate griddle and high-flame puffer unit for rapid roti and phulka production.",
    images: [
      "/images/products/hot-plate-with-puffer-1.jpg",
      "/images/products/hot-plate-with-puffer-2.jpg",
      "/images/products/hot-plate-with-puffer-3.jpg",
    ],
  },
  {
    sku: "HKW-CK-031",
    name: "Idly Box with Steam Generator",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 38500,
    powerType: "Gas",
    dimensions: "650 x 650 x 1450 mm",
    shortDescription:
      "Multi-tray stainless steel commercial idly steamer box integrated with a rapid-boil steam generator for South Indian kitchens.",
    images: [
      "/images/products/idly-box-with-steam-generator-1.jpg",
      "/images/products/idly-box-with-steam-generator-2.jpg",
      "/images/products/idly-box-with-steam-generator-3.jpg",
    ],
  },
  {
    sku: "HKW-CK-032",
    name: "Dosa Plate",
    categorySlug: "cooking-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 27500,
    powerType: "Gas",
    dimensions: "1200 x 700 x 850+150 mm",
    shortDescription:
      "Heavy 16mm mild-steel polished tawa dosa griddle with uniform multi-pipe gas burners, grease trough, and SS undershelf.",
    images: [
      "/images/products/dosa-plate-1.jpg",
      "/images/products/dosa-plate-2.jpg",
      "/images/products/dosa-plate-3.jpg",
      "/images/products/dosa-plate-4.jpg",
    ],
  },

  // === WASHING EQUIPMENTS (Image 2) ===
  {
    sku: "HKW-SW-033",
    name: "Single Sink",
    categorySlug: "sinks-wash-stations",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 16500,
    powerType: "Manual / SS304",
    dimensions: "700 x 650 x 850+150 mm",
    shortDescription:
      "Deep seamless single-bowl stainless steel pot-wash sink unit with rear splashback and tubular cross-braced legs.",
    images: [
      "/images/products/single-sink-1.jpg",
      "/images/products/single-sink-2.jpg",
      "/images/products/single-sink-3.jpg",
    ],
  },
  {
    sku: "HKW-SW-034",
    name: "Double Sink",
    categorySlug: "sinks-wash-stations",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 26500,
    powerType: "Manual / SS304",
    dimensions: "1300 x 650 x 850+150 mm",
    shortDescription:
      "Twin-compartment commercial stainless steel wash and rinse sink with heavy-duty basket strainers and splashback.",
    featured: true,
    images: [
      "/images/products/double-sink-1.jpg",
      "/images/products/double-sink-2.jpg",
      "/images/products/double-sink-3.jpg",
    ],
  },
  {
    sku: "HKW-SW-035",
    name: "3 Sink Unit",
    categorySlug: "sinks-wash-stations",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 36500,
    powerType: "Manual / SS304",
    dimensions: "1800 x 700 x 850+150 mm",
    shortDescription:
      "Three-compartment HACCP-compliant wash, rinse, and sanitize scullery sink unit built from 16-gauge SS-304 steel.",
    images: [
      "/images/products/3-sink-unit-1.jpg",
      "/images/products/3-sink-unit-2.jpg",
      "/images/products/3-sink-unit-3.jpg",
    ],
  },
  {
    sku: "HKW-SW-036",
    name: "Hand Wash Sink",
    categorySlug: "sinks-wash-stations",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 11500,
    powerType: "Manual / SS304",
    dimensions: "1200 x 450 x 450 mm",
    shortDescription:
      "Wall-mounted multi-station stainless steel hygiene hand-wash trough with high splashback for kitchen prep zones.",
    images: [
      "/images/products/hand-wash-sink-1.jpg",
      "/images/products/hand-wash-sink-2.jpg",
      "/images/products/hand-wash-sink-3.jpg",
    ],
  },
  {
    sku: "HKW-SS-037",
    name: "Storage Rack",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 14500,
    powerType: "Manual / SS304",
    dimensions: "1200 x 500 x 1800 mm",
    shortDescription:
      "Four-tier heavy-duty stainless steel dry-store and utensil shelving rack with reinforced corner gussets.",
    images: [
      "/images/products/storage-rack-1.jpg",
      "/images/products/storage-rack-2.jpg",
      "/images/products/storage-rack-3.jpg",
      "/images/products/storage-rack-4.jpg",
    ],
  },
  {
    sku: "HKW-SS-038",
    name: "Pot Rack",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 15500,
    powerType: "Manual / SS304",
    dimensions: "1200 x 550 x 1800 mm",
    shortDescription:
      "Five-tier ventilated tubular stainless steel pot and pan drying rack designed for commercial sculleries.",
    images: [
      "/images/products/pot-rack-1.jpg",
      "/images/products/pot-rack-2.jpg",
      "/images/products/pot-rack-3.jpg",
      "/images/products/pot-rack-4.jpg",
    ],
  },
  {
    sku: "HKW-SW-039",
    name: "Sink Table",
    categorySlug: "sinks-wash-stations",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 24500,
    powerType: "Manual / SS304",
    dimensions: "1500 x 700 x 850+150 mm",
    shortDescription:
      "Single deep-bowl commercial sink integrated with an extended flat prep/drain deck and lower storage shelf.",
    images: [
      "/images/products/sink-table-1.jpg",
      "/images/products/sink-table-2.jpg",
      "/images/products/sink-table-3.jpg",
    ],
  },
  {
    sku: "HKW-SW-040",
    name: "Tark Type Dish Landing Table",
    categorySlug: "sinks-wash-stations",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 34500,
    powerType: "Manual / SS304",
    dimensions: "1800 x 700 x 850+150 mm",
    shortDescription:
      "Heavy-duty soiled dish landing table with integrated scrap chute, pre-rinse bowl, and overhead rack shelf.",
    images: [
      "/images/products/tark-type-dish-landing-table-1.jpg",
      "/images/products/tark-type-dish-landing-table-2.jpg",
      "/images/products/tark-type-dish-landing-table-3.jpg",
    ],
  },

  // === DISPLAY COUNTERS (Image 2) ===
  {
    sku: "HKW-FD-041",
    name: "Straight Glass Bakery Display",
    categorySlug: "food-display-equipment",
    collectionSlug: "artisan-bakery-suite",
    price: 78500,
    powerType: "Electric",
    dimensions: "1200 x 700 x 1250 mm",
    shortDescription:
      "Architectural square-glass commercial bakery showcase with triple LED-lit shelves and rear sliding access doors.",
    images: [
      "/images/products/straight-glass-bakery-display-1.jpg",
      "/images/products/straight-glass-bakery-display-2.jpg",
      "/images/products/straight-glass-bakery-display-3.jpg",
      "/images/products/straight-glass-bakery-display-4.jpg",
    ],
  },
  {
    sku: "HKW-FD-042",
    name: "Cool Bakery Display",
    categorySlug: "food-display-equipment",
    collectionSlug: "artisan-bakery-suite",
    price: 89000,
    powerType: "Electric",
    dimensions: "1200 x 700 x 1250 mm",
    shortDescription:
      "Ventilated refrigerated pastry and dessert display counter maintaining +2°C to +8°C with anti-fog glass.",
    featured: true,
    images: [
      "/images/products/cool-bakery-display-1.jpg",
      "/images/products/cool-bakery-display-2.jpg",
      "/images/products/cool-bakery-display-3.jpg",
      "/images/products/cool-bakery-display-4.jpg",
    ],
  },
  {
    sku: "HKW-FD-043",
    name: "Hot Bakery Display",
    categorySlug: "food-display-equipment",
    collectionSlug: "artisan-bakery-suite",
    price: 62500,
    powerType: "Electric",
    dimensions: "1200 x 700 x 1250 mm",
    shortDescription:
      "Curved-glass heated holding showcase engineered to keep puffs, samosas, and savories crisp and warm at +65°C.",
    images: [
      "/images/products/hot-bakery-display-1.jpg",
      "/images/products/hot-bakery-display-2.jpg",
      "/images/products/hot-bakery-display-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-044",
    name: "Vertical Cake Display",
    categorySlug: "food-display-equipment",
    collectionSlug: "artisan-bakery-suite",
    price: 74500,
    powerType: "Electric",
    dimensions: "680 x 680 x 1850 mm",
    shortDescription:
      "Vertical four-sided glass chilled tower showcase with rotating or tiered shelves for celebration cakes and desserts.",
    images: [
      "/images/products/vertical-cake-display-1.jpg",
      "/images/products/vertical-cake-display-2.jpg",
      "/images/products/vertical-cake-display-3.jpg",
    ],
  },

  // === TABLES AND CHAIRS (Image 2) ===
  {
    sku: "HKW-SS-045",
    name: "Banquet Foldable Table",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 9500,
    powerType: "Manual / SS304",
    dimensions: "1800 x 750 x 750 mm",
    shortDescription:
      "Collapsible stainless-frame banquet serving table designed for rapid hotel event setup and compact flat storage.",
    images: [
      "/images/products/banquet-foldable-table-1.jpg",
      "/images/products/banquet-foldable-table-2.jpg",
      "/images/products/banquet-foldable-table-3.jpg",
      "/images/products/banquet-foldable-table-4.jpg",
    ],
  },
  {
    sku: "HKW-SS-046",
    name: "Work Table with Overhead Shelf",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 23500,
    powerType: "Manual / SS304",
    dimensions: "1500 x 700 x 850+600 mm",
    shortDescription:
      "16-gauge SS-304 kitchen prep table fitted with a double-tier overshelf for plating pass and spice storage.",
    images: [
      "/images/products/work-table-with-overhead-shelf-1.jpg",
      "/images/products/work-table-with-overhead-shelf-2.jpg",
      "/images/products/work-table-with-overhead-shelf-3.jpg",
    ],
  },
  {
    sku: "HKW-SS-047",
    name: "Work Table with 2 Under Shelves",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 18500,
    powerType: "Manual / SS304",
    dimensions: "1500 x 700 x 850+100 mm",
    shortDescription:
      "Heavy-duty brushed AISI 304 stainless steel prep table with marine-backed top, two undershelves, and adjustable bullet feet.",
    featured: true,
    images: [
      "/images/products/work-table-with-2-under-shelves-1.jpg",
      "/images/products/work-table-with-2-under-shelves-2.jpg",
      "/images/products/work-table-with-2-under-shelves-3.jpg",
    ],
  },
  {
    sku: "HKW-SS-048",
    name: "Pick Up Counter",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 32500,
    powerType: "Manual / SS304",
    dimensions: "1500 x 700 x 850+650 mm",
    shortDescription:
      "Chef pass-through plating and food pick-up counter with sliding cabinet doors and double overhead gantry shelf.",
    images: [
      "/images/products/pick-up-counter-1.jpg",
      "/images/products/pick-up-counter-2.jpg",
      "/images/products/pick-up-counter-3.jpg",
    ],
  },
  {
    sku: "HKW-SS-049",
    name: "4 Sitting Folding Table",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 14500,
    powerType: "Manual / SS304",
    dimensions: "1200 x 750 x 750 mm",
    shortDescription:
      "Integrated four-seater stainless steel canteen dining table with swing-out stools for space-saving institutional cafeterias.",
    images: [
      "/images/products/4-sitting-folding-table-1.jpg",
      "/images/products/4-sitting-folding-table-2.jpg",
      "/images/products/4-sitting-folding-table-3.jpg",
    ],
  },
  {
    sku: "HKW-SS-050",
    name: "8 Sitting Folding Table",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 24500,
    powerType: "Manual / SS304",
    dimensions: "2400 x 750 x 750 mm",
    shortDescription:
      "Heavy-duty eight-seater stainless steel canteen dining unit with attached folding stools for factories, schools, and hostels.",
    images: [
      "/images/products/8-sitting-folding-table-1.jpg",
      "/images/products/8-sitting-folding-table-2.jpg",
      "/images/products/8-sitting-folding-table-3.jpg",
    ],
  },
  {
    sku: "HKW-SS-051",
    name: "Restaurant Table",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 8500,
    powerType: "Manual / SS304",
    dimensions: "1200 x 750 x 750 mm",
    shortDescription:
      "Clean architectural stainless-frame restaurant dining table base engineered for granite, wood, or SS tabletops.",
    images: [
      "/images/products/restaurant-table-1.jpg",
      "/images/products/restaurant-table-2.jpg",
      "/images/products/restaurant-table-3.jpg",
    ],
  },
  {
    sku: "HKW-SS-052",
    name: "Hi-Rise Table SS Top",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 7800,
    powerType: "Manual / SS304",
    dimensions: "600 Dia x 1050 mm",
    shortDescription:
      "Round brushed stainless steel standing cocktail and QSR bistro table with weighted floor pedestal.",
    images: [
      "/images/products/hi-rise-table-ss-top-1.jpg",
      "/images/products/hi-rise-table-ss-top-2.jpg",
      "/images/products/hi-rise-table-ss-top-3.jpg",
    ],
  },

  // === COOLING SYSTEM (Image 2) ===
  {
    sku: "HKW-FD-053",
    name: "Bar Counter",
    categorySlug: "food-display-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 115000,
    powerType: "Electric",
    dimensions: "2400 x 750 x 900 mm",
    shortDescription:
      "Complete stainless steel commercial bar station with insulated ice bin, bottle rails, sink bowl, and undercounter chillers.",
    images: [
      "/images/products/bar-counter-1.jpg",
      "/images/products/bar-counter-2.jpg",
      "/images/products/bar-counter-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-054",
    name: "Water Cooler Double Tap",
    categorySlug: "food-display-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 34500,
    powerType: "Electric",
    dimensions: "550 x 550 x 1350 mm",
    shortDescription:
      "Full stainless steel storage-type commercial drinking water cooler with twin push-taps and rapid cooling compressor.",
    images: [
      "/images/products/water-cooler-double-tap-1.jpg",
      "/images/products/water-cooler-double-tap-2.jpg",
      "/images/products/water-cooler-double-tap-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-055",
    name: "Table Top Refrigerator",
    categorySlug: "food-display-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 58500,
    powerType: "Electric",
    dimensions: "1500 x 700 x 850 mm",
    shortDescription:
      "Three-door undercounter stainless steel chiller worktable combining refrigerated GN storage with a solid prep top.",
    images: [
      "/images/products/table-top-refrigerator-1.jpg",
      "/images/products/table-top-refrigerator-2.jpg",
      "/images/products/table-top-refrigerator-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-056",
    name: "Vertical Deep Freezer 2 Doors",
    categorySlug: "food-display-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 68500,
    powerType: "Electric",
    dimensions: "700 x 800 x 2050 mm",
    shortDescription:
      "Reach-in vertical stainless steel commercial freezer (-18°C) with digital thermostat, self-closing doors, and adjustable shelves.",
    images: [
      "/images/products/vertical-deep-freezer-2-door-1.jpg",
      "/images/products/vertical-deep-freezer-2-door-2.jpg",
      "/images/products/vertical-deep-freezer-2-door-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-057",
    name: "Vertical Deep Freezer 3 Doors",
    categorySlug: "food-display-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 89500,
    powerType: "Electric",
    dimensions: "1050 x 800 x 2050 mm",
    shortDescription:
      "Three-door vertical reach-in stainless steel deep freezer engineered for high-capacity hotel and commissary cold storage.",
    images: [
      "/images/products/vertical-deep-freezer-3-doors-1.jpg",
      "/images/products/vertical-deep-freezer-3-doors-2.jpg",
      "/images/products/vertical-deep-freezer-3-doors-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-058",
    name: "Vertical Deep Freezer 4 Doors",
    categorySlug: "food-display-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 108500,
    powerType: "Electric",
    dimensions: "1350 x 800 x 2050 mm",
    shortDescription:
      "Four-door dual-zone commercial upright stainless steel freezer/chiller offering high volume GN 2/1 shelf capacity.",
    images: [
      "/images/products/vertical-deep-freezer-4-doors-1.jpg",
      "/images/products/vertical-deep-freezer-4-doors-2.jpg",
      "/images/products/vertical-deep-freezer-4-doors-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-059",
    name: "Chest Freezer",
    categorySlug: "food-display-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 42500,
    powerType: "Electric",
    dimensions: "1450 x 700 x 860 mm",
    shortDescription:
      "Heavy-duty top-opening commercial chest deep freezer with high-density PUF insulation and lockable lid.",
    images: [
      "/images/products/chest-freezer-1.jpg",
      "/images/products/chest-freezer-2.jpg",
      "/images/products/chest-freezer-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-060",
    name: "Salad Fridge",
    categorySlug: "food-display-equipment",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 64500,
    powerType: "Electric",
    dimensions: "1500 x 700 x 1050 mm",
    shortDescription:
      "Three-door refrigerated pizza, sandwich, and salad prep counter with chilled top GN pan rail and cutting board deck.",
    images: [
      "/images/products/salad-fridge-1.jpg",
      "/images/products/salad-fridge-2.jpg",
      "/images/products/salad-fridge-3.jpg",
      "/images/products/salad-fridge-4.jpg",
    ],
  },

  // === TROLLEYS (Image 2) ===
  {
    sku: "HKW-SS-061",
    name: "Masala Trolley",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 14500,
    powerType: "Manual / SS304",
    dimensions: "750 x 500 x 850 mm",
    shortDescription:
      "Mobile stainless steel spice and condiment trolley fitted with removable GN containers and smooth lockable castors.",
    images: [
      "/images/products/masala-trolley-1.jpg",
      "/images/products/masala-trolley-2.jpg",
      "/images/products/masala-trolley-3.jpg",
    ],
  },
  {
    sku: "HKW-SS-062",
    name: "Multi Purpose Trolley",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 12500,
    powerType: "Manual / SS304",
    dimensions: "900 x 500 x 900 mm",
    shortDescription:
      "Three-tier stainless steel bussing and utility service trolley with raised tray edges and silent swivel wheels.",
    images: [
      "/images/products/multi-purpose-trolley-1.jpg",
      "/images/products/multi-purpose-trolley-2.jpg",
      "/images/products/multi-purpose-trolley-3.jpg",
      "/images/products/multi-purpose-trolley-4.jpg",
    ],
  },
  {
    sku: "HKW-SS-063",
    name: "Soiled Plate Trolley",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 16500,
    powerType: "Manual / SS304",
    dimensions: "850 x 550 x 850 mm",
    shortDescription:
      "Deep-tub stainless steel dish collection and clearing trolley built for banquet halls and large dining rooms.",
    images: [
      "/images/products/soiled-plate-trolley-1.jpg",
      "/images/products/soiled-plate-trolley-2.jpg",
      "/images/products/soiled-plate-trolley-3.jpg",
    ],
  },
  {
    sku: "HKW-SS-064",
    name: "Platform Trolley",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 11500,
    powerType: "Manual / SS304",
    dimensions: "1000 x 600 x 900 mm",
    shortDescription:
      "Heavy-load stainless steel flatbed warehouse and ration transport trolley with tubular push handle and 500 kg castors.",
    images: [
      "/images/products/platform-trolley-1.jpg",
      "/images/products/platform-trolley-2.jpg",
      "/images/products/platform-trolley-3.jpg",
      "/images/products/platform-trolley-4.jpg",
    ],
  },

  // === ARABIAN FOODS & SERVING (Image 2) ===
  {
    sku: "HKW-SH-065",
    name: "Al Faham",
    categorySlug: "shawarma-machines",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 38500,
    powerType: "Gas",
    dimensions: "1100 x 650 x 1650 mm",
    shortDescription:
      "Heavy-duty charcoal and gas Arabian Al Faham grill station with twin rotating mesh baskets and overhead exhaust canopy.",
    images: [
      "/images/products/al-faham-1.jpg",
      "/images/products/al-faham-2.jpg",
      "/images/products/al-faham-3.jpg",
      "/images/products/al-faham-4.jpg",
    ],
  },
  {
    sku: "HKW-SH-066",
    name: "Shawarma Machine",
    categorySlug: "shawarma-machines",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 36500,
    powerType: "Gas",
    dimensions: "540 x 660 x 1140 mm",
    shortDescription:
      "Commercial vertical gas shawarma broiler with ceramic infrared burners, heavy-duty spit motor, and sliding burner carriage.",
    featured: true,
    images: [
      "/images/products/shawarma-machine-1.jpg",
      "/images/products/shawarma-machine-2.jpg",
      "/images/products/shawarma-machine-3.jpg",
    ],
  },
  {
    sku: "HKW-SH-067",
    name: "Grill Chicken 15 Birds",
    categorySlug: "shawarma-machines",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 64500,
    powerType: "Gas",
    dimensions: "1050 x 550 x 1650 mm",
    shortDescription:
      "Commercial rotisserie chicken grill accommodating 15 whole birds simultaneously with tempered glass front doors.",
    images: [
      "/images/products/grill-chicken-15-birds-1.jpg",
      "/images/products/grill-chicken-15-birds-2.jpg",
      "/images/products/grill-chicken-15-birds-3.jpg",
    ],
  },
  {
    sku: "HKW-SH-068",
    name: "Barbeque",
    categorySlug: "shawarma-machines",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 22500,
    powerType: "Gas",
    dimensions: "1200 x 500 x 1950 mm",
    shortDescription:
      "Outdoor and kiosk stainless steel charcoal barbeque grill stand with skewer slots, ash drawer, and protective canopy.",
    images: [
      "/images/products/barbeque-1.jpg",
      "/images/products/barbeque-2.jpg",
      "/images/products/barbeque-3.jpg",
      "/images/products/barbeque-4.jpg",
    ],
  },
  {
    sku: "HKW-FD-069",
    name: "Curry Counter with Acrylic Top",
    categorySlug: "food-display-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 38500,
    powerType: "Electric",
    dimensions: "1500 x 700 x 850+450 mm",
    shortDescription:
      "Heated stainless steel buffet curry counter topped with a hygienic curved acrylic sneeze guard and bottom cabinet.",
    images: [
      "/images/products/curry-counter-with-acrylic-top-1.jpg",
      "/images/products/curry-counter-with-acrylic-top-2.jpg",
      "/images/products/curry-counter-with-acrylic-top-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-070",
    name: "Food Serving Bain Marie",
    categorySlug: "food-display-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 38900,
    powerType: "Electric",
    dimensions: "1500 x 700 x 850+550 mm",
    shortDescription:
      "Thermostatic wet-heat food serving bain-marie counter with tray slide rail and overhead heat-lamp gantry.",
    images: [
      "/images/products/food-serving-bain-marie-1.jpg",
      "/images/products/food-serving-bain-marie-2.jpg",
      "/images/products/food-serving-bain-marie-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-071",
    name: "Food Trolley",
    categorySlug: "food-display-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 44500,
    powerType: "Electric",
    dimensions: "1350 x 700 x 900 mm",
    shortDescription:
      "Mobile insulated hot-food banquet transport trolley with thermostatic heating and sliding service doors.",
    images: [
      "/images/products/food-trolley-1.jpg",
      "/images/products/food-trolley-2.jpg",
      "/images/products/food-trolley-3.jpg",
      "/images/products/food-trolley-4.jpg",
    ],
  },
  {
    sku: "HKW-FD-072",
    name: "Curry Counters",
    categorySlug: "food-display-equipment",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 42500,
    powerType: "Electric",
    dimensions: "1500 x 700 x 1300 mm",
    shortDescription:
      "Curved-glass front-facing heated curry display counter with illuminated menu fascia for restaurants and takeaways.",
    images: [
      "/images/products/curry-counters-1.jpg",
      "/images/products/curry-counters-2.jpg",
      "/images/products/curry-counters-3.jpg",
    ],
  },
  {
    sku: "HKW-FD-073",
    name: "Long Body Round Container BM",
    categorySlug: "food-display-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 36500,
    powerType: "Electric",
    dimensions: "1800 x 650 x 850 mm",
    shortDescription:
      "Extended linear bain-marie counter accommodating multiple round stainless curry vessels for high-volume canteens.",
    images: [
      "/images/products/long-body-round-container-bm-1.jpg",
      "/images/products/long-body-round-container-bm-2.jpg",
      "/images/products/long-body-round-container-bm-3.jpg",
      "/images/products/long-body-round-container-bm-4.jpg",
    ],
  },
  {
    sku: "HKW-FD-074",
    name: "6 Round Container BM",
    categorySlug: "food-display-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 28500,
    powerType: "Electric",
    dimensions: "1100 x 700 x 850 mm",
    shortDescription:
      "Six-pot round-container wet bain-marie warmer with stainless steel lids and lower storage shelf.",
    images: [
      "/images/products/6-round-container-bain-marie-1.jpg",
      "/images/products/6-round-container-bain-marie-2.jpg",
      "/images/products/6-round-container-bain-marie-3.jpg",
      "/images/products/6-round-container-bain-marie-4.jpg",
    ],
  },
  {
    sku: "HKW-FD-075",
    name: "ELECTRICAL & STEAM HOT BAIN MARIE",
    categorySlug: "food-display-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 21500,
    powerType: "Electric",
    dimensions: "750 x 700 x 850 mm",
    shortDescription:
      "Compact four-pot round-container bain-marie server ideal for small canteens, mess halls, and cloud kitchens.",
    images: [
      "/images/products/electrical-steam-hot-bain-marie-1.jpg",
      "/images/products/electrical-steam-hot-bain-marie-2.jpg",
      "/images/products/electrical-steam-hot-bain-marie-3.jpg",
      "/images/products/electrical-steam-hot-bain-marie-4.jpg",
    ],
  },
  {
    sku: "HKW-FD-076",
    name: "Table Top BM",
    categorySlug: "food-display-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 16500,
    powerType: "Electric",
    dimensions: "1200 x 550 x 450 mm",
    shortDescription:
      "Countertop stainless steel bain-marie food warmer with angled glass sneeze guard for buffet counters.",
    images: [
      "/images/products/table-top-bm-1.jpg",
      "/images/products/table-top-bm-2.jpg",
      "/images/products/table-top-bm-3.jpg",
    ],
  },
  {
    sku: "HKW-CK-077",
    name: "Rice Vessels",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 28500,
    powerType: "Gas",
    dimensions: "650 Dia x 950 mm",
    shortDescription:
      "Tilting bulk stainless steel rice cooking and starch-straining vessel mounted on a heavy tubular cradle stand.",
    images: [
      "/images/products/rice-vessels-1.jpg",
      "/images/products/rice-vessels-2.jpg",
      "/images/products/rice-vessels-3.jpg",
      "/images/products/rice-vessels-4.jpg",
    ],
  },
  {
    sku: "HKW-CK-078",
    name: "Steamer",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 39500,
    powerType: "Gas",
    dimensions: "700 x 700 x 1550 mm",
    shortDescription:
      "Multi-deck commercial steam cabinet engineered for bulk cooking of rice, idly, momos, and vegetables.",
    images: [
      "/images/products/steamer-1.jpg",
      "/images/products/steamer-2.jpg",
      "/images/products/steamer-3.jpg",
    ],
  },
  {
    sku: "HKW-DP-079",
    name: "Chapathi Making Machine",
    categorySlug: "dough-preparation",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 145000,
    powerType: "Electric",
    dimensions: "1500 x 650 x 1150 mm",
    shortDescription:
      "Automated commercial chapathi pressing and roasting machine producing up to 1,000 uniform rotis per hour.",
    inStock: false,
    images: [
      "/images/products/chapati-making-machine-1.jpg",
      "/images/products/chapati-making-machine-2.jpg",
      "/images/products/chapati-making-machine-3.jpg",
    ],
  },
  {
    sku: "HKW-CK-080",
    name: "Commercial Rice Cooker",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 34500,
    powerType: "Electric",
    dimensions: "650 Dia x 950 mm",
    shortDescription:
      "Double-jacketed insulated bulk commercial rice boiler and cooker with safety pressure valve and heavy side handles.",
    images: [
      "/images/products/commercial-rice-cooker-1.jpg",
      "/images/products/commercial-rice-cooker-2.jpg",
      "/images/products/commercial-rice-cooker-3.png",
      "/images/products/commercial-rice-cooker-4.jpg",
    ],
  },
];

export const PRODUCTS: ProductItem[] = PRODUCT_SEEDS.map((seed, index) => buildProduct(seed, index));

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Return rounded percentage discount when compareAtPrice exceeds price. */
export function getDiscountPercent(price: number, compareAtPrice?: number): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCollectionBySlug(slug: string): CollectionItem | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: string): ProductItem[] {
  return PRODUCTS.filter((p) => p.categorySlug === slug);
}

export function getProductsByCollection(slug: string): ProductItem[] {
  return PRODUCTS.filter((p) => p.collectionSlug === slug);
}

/** Search products by title, SKU, category, description, material, power type, or features. */
export function searchProducts(rawQuery: string, source: ProductItem[] = PRODUCTS): ProductItem[] {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) return source;
  const tokens = normalized.split(/\s+/).filter(Boolean);

  return source
    .map((p) => {
      const title = p.name.toLowerCase();
      const sku = p.sku.toLowerCase();
      const category = p.categoryName.toLowerCase();
      const desc = p.shortDescription.toLowerCase();
      const haystack = `${title} ${sku} ${category} ${desc} ${p.material.toLowerCase()} ${p.powerType.toLowerCase()} ${p.dimensions.toLowerCase()} ${p.features.join(" ").toLowerCase()}`;

      const matchesAll = tokens.every((t) => haystack.includes(t));
      if (!matchesAll) return null;

      let score = 0;
      if (title.includes(normalized)) score += 10;
      if (sku.includes(normalized)) score += 8;
      if (category.includes(normalized)) score += 4;
      if (desc.includes(normalized)) score += 2;
      for (const t of tokens) {
        if (title.includes(t)) score += 3;
      }
      return { product: p, score };
    })
    .filter((entry): entry is { product: ProductItem; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.product);
}
