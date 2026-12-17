"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, ProductItem } from "@/data/catalog";
import { AddressRecord, InquiryRecord, MOCK_ADDRESSES, MOCK_INQUIRIES } from "@/data/mockDb";

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface NewProductInput {
  name: string;
  sku: string;
  categorySlug: string;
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
  specs?: Record<string, string>;
  thumbnail?: string;
  images?: string[];
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  company: string;
  gstin: string;
  role: "customer" | "admin";
}

interface StoreContextValue {
  allProducts: ProductItem[];
  customProducts: ProductItem[];
  addProduct: (input: NewProductInput) => ProductItem;
  updateProduct: (productId: string, input: NewProductInput) => ProductItem | null;
  deleteCustomProduct: (productId: string) => void;
  cart: CartLine[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  user: UserProfile | null;
  loginDemo: (email: string, name?: string) => void;
  logoutUser: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  addresses: AddressRecord[];
  addAddress: (addr: Omit<AddressRecord, "id">) => void;
  removeAddress: (id: string) => void;
  inquiries: InquiryRecord[];
  addInquiry: (inq: Omit<InquiryRecord, "id" | "status" | "createdAt">) => InquiryRecord;
  resolveInquiry: (id: string) => void;
  whatsappModalOpen: boolean;
  lastAddedItem: { product: ProductItem; quantity: number } | null;
  openWhatsAppCartModal: () => void;
  closeWhatsAppCartModal: () => void;
  getCartItemsDetailed: () => Array<{ product: ProductItem; quantity: number }>;
}

const DEFAULT_COLLECTION_BY_CATEGORY: Record<string, string> = {
  "bakery-equipment": "artisan-bakery-suite",
  "commercial-ovens": "artisan-bakery-suite",
  "cooking-equipment": "hotel-banquet-heavy-duty",
  "dough-preparation": "artisan-bakery-suite",
  "food-display-equipment": "qsr-shawarma-grill-line",
  "stainless-steel-equipment": "cloud-kitchen-starter-pack",
  "shawarma-machines": "qsr-shawarma-grill-line",
  "sinks-wash-stations": "cloud-kitchen-starter-pack",
};

function slugifyProduct(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || `product-${Date.now()}`;
}

const DEFAULT_USER: UserProfile = {
  name: "Aarav Mehta",
  email: "procurement@crustandcrumb.in",
  phone: "+91 98110 44219",
  company: "Crust & Crumb Artisans Pvt Ltd",
  gstin: "07AABCC1234D1Z5",
  role: "customer",
};

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "hkw_store_state_v2";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [customProducts, setCustomProducts] = useState<ProductItem[]>([]);
  const [productOverrides, setProductOverrides] = useState<Record<string, Partial<ProductItem>>>({});
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [addresses, setAddresses] = useState<AddressRecord[]>(MOCK_ADDRESSES);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(MOCK_INQUIRIES);
  const [whatsappModalOpen, setWhatsappModalOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState<{
    product: ProductItem;
    quantity: number;
  } | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.customProducts)) setCustomProducts(parsed.customProducts);
        if (parsed.productOverrides && typeof parsed.productOverrides === "object") {
          setProductOverrides(parsed.productOverrides);
        }
        const isExpired =
          typeof parsed.cartWishlistExpiresAt === "number" &&
          Date.now() > parsed.cartWishlistExpiresAt;
        if (!isExpired) {
          if (Array.isArray(parsed.cart)) setCart(parsed.cart);
          if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
        }
        if (parsed.user !== undefined) setUser(parsed.user);
        if (Array.isArray(parsed.addresses)) setAddresses(parsed.addresses);
        if (Array.isArray(parsed.inquiries)) setInquiries(parsed.inquiries);
      }
    } catch {
      // Ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          customProducts,
          productOverrides,
          cart,
          wishlist,
          cartWishlistExpiresAt: Date.now() + THIRTY_DAYS_MS,
          user,
          addresses,
          inquiries,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [customProducts, productOverrides, cart, wishlist, user, addresses, inquiries, hydrated]);

  const allProducts = useMemo(() => {
    const mergedBuiltIns = PRODUCTS.map((base) =>
      productOverrides[base.id] ? { ...base, ...productOverrides[base.id] } : base
    );
    return [...customProducts, ...mergedBuiltIns];
  }, [customProducts, productOverrides]);

  const addProduct = (input: NewProductInput): ProductItem => {
    const category = CATEGORIES.find((c) => c.slug === input.categorySlug) || CATEGORIES[0];
    const baseSlug = slugifyProduct(input.name);
    const existingSlugs = new Set(allProducts.map((p) => p.slug));
    let slug = baseSlug;
    let suffix = 2;
    while (existingSlugs.has(slug)) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const newItem: ProductItem = {
      id: `custom-${Date.now()}`,
      slug,
      sku: input.sku.trim().toUpperCase(),
      name: input.name.trim(),
      categorySlug: category.slug,
      categoryName: category.name,
      collectionSlug: DEFAULT_COLLECTION_BY_CATEGORY[category.slug] || "artisan-bakery-suite",
      price: Math.max(0, Number(input.price) || 0),
      compareAtPrice:
        input.compareAtPrice && input.compareAtPrice > input.price
          ? Number(input.compareAtPrice)
          : undefined,
      inStock: input.inStock,
      stockCount: input.inStock ? Math.max(1, Number(input.stockCount) || 1) : 0,
      leadTime:
        input.leadTime.trim() ||
        (input.inStock ? "Dispatches in 2–5 business days" : "Made to order in 10–14 business days"),
      powerType: input.powerType,
      material: input.material.trim() || "AISI 304 Heavy Gauge Stainless Steel",
      dimensions: input.dimensions.trim() || "Standard Commercial Footprint",
      warranty: input.warranty.trim() || "12 Months Comprehensive On-Site",
      shortDescription: input.shortDescription.trim(),
      features:
        input.features.length > 0
          ? input.features
          : ["Heavy-duty AISI 304 stainless steel fabrication", "Tested for continuous commercial shifts"],
      specs:
        input.specs && Object.keys(input.specs).length > 0
          ? input.specs
          : { "Power Supply": input.powerType, Grade: input.material || "SS-304 Food Grade" },
      thumbnail: input.thumbnail?.trim() || input.images?.[0] || undefined,
      images: input.images && input.images.length > 0 ? input.images : undefined,
      isCustom: true,
    };

    setCustomProducts((prev) => [newItem, ...prev]);
    return newItem;
  };

  const updateProduct = (productId: string, input: NewProductInput): ProductItem | null => {
    const category = CATEGORIES.find((c) => c.slug === input.categorySlug) || CATEGORIES[0];
    const patch: Partial<ProductItem> = {
      sku: input.sku.trim().toUpperCase(),
      name: input.name.trim(),
      categorySlug: category.slug,
      categoryName: category.name,
      collectionSlug: DEFAULT_COLLECTION_BY_CATEGORY[category.slug] || "artisan-bakery-suite",
      price: Math.max(0, Number(input.price) || 0),
      compareAtPrice:
        input.compareAtPrice && input.compareAtPrice > input.price
          ? Number(input.compareAtPrice)
          : undefined,
      inStock: input.inStock,
      stockCount: input.inStock ? Math.max(1, Number(input.stockCount) || 1) : 0,
      leadTime:
        input.leadTime.trim() ||
        (input.inStock ? "Dispatches in 2–5 business days" : "Made to order in 10–14 business days"),
      powerType: input.powerType,
      material: input.material.trim() || "AISI 304 Heavy Gauge Stainless Steel",
      dimensions: input.dimensions.trim() || "Standard Commercial Footprint",
      warranty: input.warranty.trim() || "12 Months Comprehensive On-Site",
      shortDescription: input.shortDescription.trim(),
      features:
        input.features.length > 0
          ? input.features
          : ["Heavy-duty AISI 304 stainless steel fabrication", "Tested for continuous commercial shifts"],
      thumbnail: input.thumbnail?.trim() || input.images?.[0] || undefined,
      images: input.images && input.images.length > 0 ? input.images : undefined,
    };

    const existingCustom = customProducts.find((p) => p.id === productId);
    if (existingCustom) {
      const updated: ProductItem = { ...existingCustom, ...patch };
      setCustomProducts((prev) => prev.map((p) => (p.id === productId ? updated : p)));
      return updated;
    }

    const baseBuiltIn = PRODUCTS.find((p) => p.id === productId);
    if (baseBuiltIn) {
      const updated: ProductItem = { ...baseBuiltIn, ...patch };
      setProductOverrides((prev) => ({ ...prev, [productId]: patch }));
      return updated;
    }

    return null;
  };

  const deleteCustomProduct = (productId: string) => {
    setCustomProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const addToCart = (productId: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { productId, quantity: qty }];
    });

    const targetProduct = allProducts.find((p) => p.id === productId);
    if (targetProduct) {
      setLastAddedItem({ product: targetProduct, quantity: qty });
      setWhatsappModalOpen(true);
    }
  };

  const openWhatsAppCartModal = () => setWhatsappModalOpen(true);
  const closeWhatsAppCartModal = () => setWhatsappModalOpen(false);

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity: qty } : item))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const loginDemo = (email: string, name?: string) => {
    setUser({
      ...DEFAULT_USER,
      email,
      name: name || email.split("@")[0].replace(/[._]/g, " "),
    });
  };

  const logoutUser = () => setUser(null);

  const updateProfile = (patch: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : { ...DEFAULT_USER, ...patch }));
  };

  const addAddress = (addr: Omit<AddressRecord, "id">) => {
    const newAddr: AddressRecord = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) => [...prev, newAddr]);
  };

  const removeAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const addInquiry = (inq: Omit<InquiryRecord, "id" | "status" | "createdAt">): InquiryRecord => {
    const newItem: InquiryRecord = {
      ...inq,
      id: `INQ-${String(Date.now()).slice(-4)}`,
      status: "Open",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setInquiries((prev) => [newItem, ...prev]);
    return newItem;
  };

  const resolveInquiry = (id: string) => {
    setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status: "Resolved" } : inq)));
  };

  const getCartItemsDetailed = () => {
    return cart
      .map((line) => {
        const product = allProducts.find((p) => p.id === line.productId);
        return product ? { product, quantity: line.quantity } : null;
      })
      .filter((x): x is { product: ProductItem; quantity: number } => x !== null);
  };

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const product = allProducts.find((p) => p.id === item.productId);
      return acc + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart, allProducts]);

  return (
    <StoreContext.Provider
      value={{
        allProducts,
        customProducts,
        addProduct,
        updateProduct,
        deleteCustomProduct,
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        isWishlisted,
        user,
        loginDemo,
        logoutUser,
        updateProfile,
        addresses,
        addAddress,
        removeAddress,
        inquiries,
        addInquiry,
        resolveInquiry,
        whatsappModalOpen,
        lastAddedItem,
        openWhatsAppCartModal,
        closeWhatsAppCartModal,
        getCartItemsDetailed,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

