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
  },
  {
    sku: "HKW-FD-019",
    name: "Chinese Fast Food Counter",
    categorySlug: "food-display-equipment",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 41500,
    powerType: "Gas",
    dimensions: "1500 x 700 x 1950 mm",
    shortDescription:
      "Compact street-food and food-court Chinese fast food display and wok prep counter with glass showcase shelves and under-storage.",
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
  },
  {
    sku: "HKW-CK-022",
    name: "2+1 Burner Chinese Range with Stockpot",
    categorySlug: "cooking-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 48500,
    powerType: "Gas",
    dimensions: "1800 x 800 x 850+300 mm",
    shortDescription:
      "High-flame twin Chinese wok range integrated with a side stockpot burner, water cooling deck, and heavy cast-iron wok rings.",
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
  },
  {
    sku: "HKW-CK-024",
    name: "Single Burner Biryani Range",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 21500,
    powerType: "Gas",
    dimensions: "750 x 750 x 550 mm",
    shortDescription:
      "Low-height heavy-gauge stainless steel biryani stove engineered to support large handi vessels with high-output circular flame.",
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
  },
  {
    sku: "HKW-CK-029",
    name: "Tandoor Char Coal / Tandoor Gas",
    categorySlug: "cooking-equipment",
    collectionSlug: "hotel-banquet-heavy-duty",
    price: 26500,
    powerType: "Gas",
    dimensions: "800 x 800 x 900 mm",
    shortDescription:
      "Square stainless steel commercial clay tandoor insulated with glass-wool, available in both charcoal and gas-fired configurations.",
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
  },
  {
    sku: "HKW-FD-044",
    name: "Cake Display Counter",
    categorySlug: "food-display-equipment",
    collectionSlug: "artisan-bakery-suite",
    price: 74500,
    powerType: "Electric",
    dimensions: "680 x 680 x 1850 mm",
    shortDescription:
      "Vertical four-sided glass chilled tower showcase with rotating or tiered shelves for celebration cakes and desserts.",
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
  },
  {
    sku: "HKW-SS-047",
    name: "Work Table",
    categorySlug: "stainless-steel-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 18500,
    powerType: "Manual / SS304",
    dimensions: "1500 x 700 x 850+100 mm",
    shortDescription:
      "Heavy-duty brushed AISI 304 stainless steel prep table with marine-backed top, undershelf, and adjustable bullet feet.",
    featured: true,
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
  },
  {
    sku: "HKW-SH-067",
    name: "Grill Chicken 16 Birds",
    categorySlug: "shawarma-machines",
    collectionSlug: "qsr-shawarma-grill-line",
    price: 64500,
    powerType: "Gas",
    dimensions: "1050 x 550 x 1650 mm",
    shortDescription:
      "Four-spit commercial rotisserie chicken grill accommodating 16 whole birds simultaneously with tempered glass front doors.",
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
  },
  {
    sku: "HKW-FD-075",
    name: "4 Round Container BM",
    categorySlug: "food-display-equipment",
    collectionSlug: "cloud-kitchen-starter-pack",
    price: 21500,
    powerType: "Electric",
    dimensions: "750 x 700 x 850 mm",
    shortDescription:
      "Compact four-pot round-container bain-marie server ideal for small canteens, mess halls, and cloud kitchens.",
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
