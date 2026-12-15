import { CATEGORIES, COLLECTIONS, ProductItem } from "@/data/catalog";

export type BotWidgetType =
  | "products"
  | "categories"
  | "suites"
  | "wishlist"
  | "quote_form"
  | "support_form"
  | "whatsapp";

export interface BotActionChip {
  label: string;
  query?: string;
  href?: string;
  action?: "open_quote" | "open_support" | "open_whatsapp";
}

export interface BotMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  widget?: BotWidgetType;
  products?: ProductItem[];
  chips?: BotActionChip[];
}

export interface BotEngineContext {
  allProducts: ProductItem[];
  wishlistCount: number;
  isLoggedIn: boolean;
  userName?: string;
}

const STOP_WORDS = new Set([
  "i",
  "me",
  "my",
  "we",
  "need",
  "want",
  "looking",
  "for",
  "a",
  "an",
  "the",
  "show",
  "find",
  "search",
  "give",
  "tell",
  "about",
  "please",
  "pls",
  "can",
  "you",
  "do",
  "have",
  "any",
  "with",
  "in",
  "of",
  "to",
  "is",
  "are",
  "price",
  "cost",
  "buy",
  "order",
  "equipment",
  "machine",
  "machines",
  "commercial",
]);

function extractMaxBudget(text: string): number | null {
  const normalized = text.toLowerCase().replace(/,/g, "");
  const lakhMatch = normalized.match(/(?:under|below|less than|max|budget|within)\s*(?:rs\.?|inr|₹)?\s*(\d+(?:\.\d+)?)\s*(?:lakh|lac|l)\b/);
  if (lakhMatch) {
    return Math.round(parseFloat(lakhMatch[1]) * 100000);
  }
  const kMatch = normalized.match(/(?:under|below|less than|max|budget|within)\s*(?:rs\.?|inr|₹)?\s*(\d+(?:\.\d+)?)\s*k\b/);
  if (kMatch) {
    return Math.round(parseFloat(kMatch[1]) * 1000);
  }
  const numMatch = normalized.match(/(?:under|below|less than|max|budget|within)\s*(?:rs\.?|inr|₹)?\s*(\d{4,7})\b/);
  if (numMatch) {
    return parseInt(numMatch[1], 10);
  }
  return null;
}

export function searchCatalogProducts(
  query: string,
  allProducts: ProductItem[],
  limit = 6
): ProductItem[] {
  const q = query.toLowerCase().trim();
  const maxBudget = extractMaxBudget(q);

  const exactSku = allProducts.find((p) => p.sku.toLowerCase() === q || q.includes(p.sku.toLowerCase()));
  if (exactSku) return [exactSku];

  let powerFilter: ProductItem["powerType"] | null = null;
  if (/\belectric\b|\belectrical\b/.test(q)) powerFilter = "Electric";
  else if (/\bgas\b|\blpg\b/.test(q)) powerFilter = "Gas";
  else if (/\bmanual\b|\bss304\b|\bss-304\b/.test(q)) powerFilter = "Manual / SS304";

  const tokens = q
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));

  const scored = allProducts
    .filter((p) => (maxBudget ? p.price <= maxBudget : true))
    .filter((p) => (powerFilter ? p.powerType === powerFilter : true))
    .map((product) => {
      let score = 0;
      const haystack = [
        product.name,
        product.sku,
        product.categoryName,
        product.categorySlug.replace(/-/g, " "),
        product.shortDescription,
        product.material,
        product.powerType,
        ...product.features,
        ...Object.values(product.specs || {}),
      ]
        .join(" ")
        .toLowerCase();

      for (const token of tokens) {
        if (product.name.toLowerCase().includes(token)) score += 6;
        else if (product.categoryName.toLowerCase().includes(token)) score += 4;
        else if (haystack.includes(token)) score += 2;
      }

      if (tokens.length === 0 && (maxBudget || powerFilter)) {
        score += 1;
      }
      if (product.featured) score += 0.5;
      if (product.inStock) score += 0.25;

      return { product, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.product);
}

export function generateBotReply(
  rawInput: string,
  ctx: BotEngineContext
): Omit<BotMessage, "id" | "sender" | "timestamp"> {
  const text = rawInput.trim();
  const q = text.toLowerCase();

  // 1. Greetings & Help
  if (/^(hi|hello|hey|namaste|good morning|good evening|help|menu|start|what can you do)\b/i.test(q)) {
    return {
      text: `Welcome${ctx.userName ? `, ${ctx.userName}` : ""} to Hind Kitchen World! I'm KitchenBot AI. You can browse & search equipment, view technical specs, request a custom B2B quote (BOQ), or get technical & fabrication support — all right here.`,
      chips: [
        { label: "BROWSE CATEGORIES", query: "show categories" },
        { label: "TOP SELLING", query: "top selling equipment" },
        { label: "REQUEST QUOTE / BOQ", action: "open_quote" },
        { label: "CUSTOM FABRICATION", action: "open_support" },
      ],
    };
  }

  // 2. Wishlist
  if (/\b(wishlist|saved|favorites|favourites)\b/.test(q)) {
    return {
      text:
        ctx.wishlistCount > 0
          ? `You have ${ctx.wishlistCount} saved item(s) in your wishlist:`
          : "Your wishlist is empty. Tap the heart icon on any product card to save equipment for later.",
      widget: "wishlist",
      chips: [
        { label: "OPEN WISHLIST PAGE", href: "/wishlist" },
        { label: "TOP SELLING", query: "top selling equipment" },
      ],
    };
  }

  // 3. Request Quote / BOQ
  if (/\b(quote|quotation|boq|estimate|bulk|turnkey|tender|pricing sheet)\b/.test(q)) {
    return {
      text: "Fill out the quick Commercial Quote (BOQ) form right here — we'll generate a reference ID and our B2B engineering desk will prepare an itemized quotation within 24 hours.",
      widget: "quote_form",
      chips: [
        { label: "TOP SELLING", query: "top selling equipment" },
        { label: "FULL QUOTE PAGE", href: "/request-a-quote" },
      ],
    };
  }

  // 6. Custom Fabrication / Technical Support / Callback
  if (/\b(custom|cad|dimension|size|bespoke|support|complaint|ticket|callback|call back|talk to sales|contact|engineer|technician)\b/.test(q)) {
    return {
      text: "Our CNC fabrication unit builds custom AISI-304 stainless steel dimensions in 5–7 business days, and our technical desk handles 3-phase power, gas line, and installation queries. Submit a quick request below or reach us directly on WhatsApp:",
      widget: "support_form",
      chips: [
        { label: "CHAT ON WHATSAPP", action: "open_whatsapp" },
        { label: "CONTACT PAGE", href: "/contact" },
        { label: "SUPPORT DESK", href: "/support" },
      ],
    };
  }

  // 5. Categories & Curated Suites
  if (/\b(categor|all equipment|what do you sell|catalog|catalogue|browse)\b/.test(q)) {
    return {
      text: `We manufacture ${CATEGORIES.length} core commercial kitchen equipment lines in food-grade AISI-304 stainless steel. Tap any category to view products:`,
      widget: "categories",
      chips: [
        { label: "CURATED SUITES", query: "show curated suites" },
        { label: "TOP SELLING", query: "top selling equipment" },
      ],
    };
  }

  if (/\b(suite|bundle|starter pack|cloud kitchen|hotel|banquet|bakery setup|qsr)\b/.test(q)) {
    return {
      text: `Explore our ${COLLECTIONS.length} turnkey Kitchen Suites engineered for fast launches and volume service:`,
      widget: "suites",
      chips: [
        { label: "REQUEST TURNKEY QUOTE", action: "open_quote" },
        { label: "INDUSTRIES", href: "/industries" },
      ],
    };
  }

  // 9. Top selling / Featured
  if (/\b(top|best|popular|featured|recommend)\b/.test(q)) {
    const featured = ctx.allProducts.filter((p) => p.featured).slice(0, 6);
    const results = featured.length > 0 ? featured : ctx.allProducts.slice(0, 6);
    return {
      text: "Here are our top-selling commercial kitchen machines — view full specs or request a quote:",
      widget: "products",
      products: results,
      chips: [
        { label: "VIEW ALL IN SHOP", href: "/shop" },
        { label: "REQUEST QUOTE", action: "open_quote" },
      ],
    };
  }

  // 10. FAQs: GST, Warranty, Shipping, Spare Parts, Location
  if (/\b(gst|tax|invoice|billing)\b/.test(q)) {
    return {
      text: "Yes! Every Hind Kitchen World order includes a compliant 18% GST tax invoice with your company GSTIN for full Input Tax Credit (ITC).",
      chips: [
        { label: "REQUEST B2B QUOTE", action: "open_quote" },
        { label: "READ FAQS", href: "/faq" },
      ],
    };
  }

  if (/\b(warranty|guarantee|amc|service)\b/.test(q)) {
    return {
      text: "Thermal and motor-driven machinery carries a 12 to 18-month comprehensive on-site warranty. All AISI-304 stainless steel structural fabrication carries a 36-month structural warranty, with optional AMC coverage.",
      chips: [
        { label: "TECHNICAL SUPPORT", action: "open_support" },
        { label: "READ FAQS", href: "/faq" },
      ],
    };
  }

  if (/\b(ship|shipping|freight|delivery|pan india|install|commissioning)\b/.test(q)) {
    return {
      text: "We ship wooden-crated equipment pan-India via insured commercial freight carriers, with optional on-site commissioning for turnkey kitchen setups. Standard in-stock machines dispatch in 2–5 business days.",
      chips: [
        { label: "SHIPPING POLICY", href: "/shipping-policy" },
        { label: "TALK TO SUPPORT", action: "open_support" },
      ],
    };
  }

  if (/\b(spare|parts|element|thermostat|burner)\b/.test(q)) {
    return {
      text: "We stock all wear-and-tear spare parts (heating elements, PID thermostats, gas burners, motors) at our New Delhi facility for 24–48 hour courier dispatch.",
      chips: [
        { label: "REQUEST SPARE PART", action: "open_support" },
        { label: "CHAT ON WHATSAPP", action: "open_whatsapp" },
      ],
    };
  }

  if (/\b(whatsapp|phone|call|location|address|factory|delhi|okhla)\b/.test(q)) {
    return {
      text: "Hind Kitchen World Manufacturing & Experience Center is in Okhla Industrial Estate, New Delhi. Reach our sales desk directly on WhatsApp (+91 98110 77500) or submit an inquiry here.",
      widget: "whatsapp",
      chips: [
        { label: "CONTACT PAGE", href: "/contact" },
        { label: "OPEN SUPPORT FORM", action: "open_support" },
      ],
    };
  }

  // 11. Product Search (Catalog + Budget + Power Type + SKU)
  const matchedProducts = searchCatalogProducts(text, ctx.allProducts, 6);
  if (matchedProducts.length > 0) {
    return {
      text: `Found ${matchedProducts.length} matching item${matchedProducts.length > 1 ? "s" : ""} for "${text}". View full specs, save to wishlist, or request a quote:`,
      widget: "products",
      products: matchedProducts,
      chips: [
        { label: "REQUEST BULK QUOTE", action: "open_quote" },
        { label: "BROWSE ALL", href: "/shop" },
      ],
    };
  }

  // 12. Fallback with helpful actions
  return {
    text: `I couldn't find an exact product match for "${text}". Try searching by equipment name (e.g., "deck oven", "spiral mixer", "shawarma", "bain marie", "work table"), budget (e.g., "ovens under 80000"), or choose an action below:`,
    chips: [
      { label: "BROWSE CATEGORIES", query: "show categories" },
      { label: "TOP SELLING", query: "top selling equipment" },
      { label: "REQUEST CUSTOM QUOTE", action: "open_quote" },
      { label: "TALK TO SALES", action: "open_support" },
    ],
  };
}

