"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import {
  CheckCircle2,
  ImagePlus,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { CATEGORIES, formatINR, ProductItem } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const SKU_PREFIX_BY_CATEGORY: Record<string, string> = {
  "bakery-equipment": "HKW-BK",
  "commercial-ovens": "HKW-OV",
  "cooking-equipment": "HKW-CK",
  "dough-preparation": "HKW-DP",
  "food-display-equipment": "HKW-FD",
  "stainless-steel-equipment": "HKW-SS",
  "shawarma-machines": "HKW-SH",
  "sinks-wash-stations": "HKW-SK",
};

const STUDIO_IMAGE_PRESETS = [
  { label: "Bakery", src: "/images/cat-bakery.jpg" },
  { label: "Ovens", src: "/images/cat-ovens.jpg" },
  { label: "Cooking Range", src: "/images/cat-cooking.jpg" },
  { label: "Dough Mixer", src: "/images/cat-dough.jpg" },
  { label: "Display", src: "/images/cat-display.jpg" },
  { label: "SS Fabrication", src: "/images/cat-fabrication.jpg" },
  { label: "Shawarma", src: "/images/cat-shawarma.jpg" },
  { label: "Wash Sink", src: "/images/cat-sinks.jpg" },
];

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file"));
      img.onload = () => {
        const maxSide = 900;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function AdminProductsPage() {
  const { allProducts, customProducts, addProduct, updateProduct, deleteCustomProduct } = useStore();
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [statusNotice, setStatusNotice] = useState<{ mode: "added" | "updated"; item: ProductItem } | null>(
    null
  );
  const [formError, setFormError] = useState("");

  const suggestSku = (catSlug: string) => {
    const prefix = SKU_PREFIX_BY_CATEGORY[catSlug] || "HKW-EQ";
    const num = String(allProducts.length + 1).padStart(3, "0");
    return `${prefix}-${num}`;
  };

  // Form states
  const [name, setName] = useState("");
  const [sku, setSku] = useState(() => suggestSku(CATEGORIES[0].slug));
  const [categorySlug, setCategorySlug] = useState(CATEGORIES[0].slug);
  const [powerType, setPowerType] = useState<"Electric" | "Gas" | "Manual / SS304">("Electric");
  const [price, setPrice] = useState("");
  const [compareAtPrice, setCompareAtPrice] = useState("");
  const [inStock, setInStock] = useState(true);
  const [stockCount, setStockCount] = useState("10");
  const [leadTime, setLeadTime] = useState("Dispatches in 2–5 business days");
  const [dimensions, setDimensions] = useState("1200 x 800 x 850 mm");
  const [material, setMaterial] = useState("AISI 304 Heavy Gauge Stainless Steel");
  const [warranty, setWarranty] = useState("12 Months Comprehensive On-Site");
  const [shortDescription, setShortDescription] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [thumbnailUrlInput, setThumbnailUrlInput] = useState("");
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [images, setImages] = useState<string[]>([]);

  const resetForm = (nextCat = CATEGORIES[0].slug) => {
    setName("");
    setCategorySlug(nextCat);
    setSku(suggestSku(nextCat));
    setPowerType("Electric");
    setPrice("");
    setCompareAtPrice("");
    setInStock(true);
    setStockCount("10");
    setLeadTime("Dispatches in 2–5 business days");
    setDimensions("1200 x 800 x 850 mm");
    setMaterial("AISI 304 Heavy Gauge Stainless Steel");
    setWarranty("12 Months Comprehensive On-Site");
    setShortDescription("");
    setFeaturesText("");
    setThumbnail("");
    setThumbnailUrlInput("");
    setImageUrlInput("");
    setImages([]);
    setFormError("");
  };

  const openAddModal = () => {
    setEditingProduct(null);
    resetForm(CATEGORIES[0].slug);
    setModalOpen(true);
  };

  const openEditModal = (product: ProductItem) => {
    setEditingProduct(product);
    setName(product.name);
    setCategorySlug(product.categorySlug);
    setSku(product.sku);
    setPowerType(product.powerType);
    setPrice(String(product.price));
    setCompareAtPrice(product.compareAtPrice ? String(product.compareAtPrice) : "");
    setInStock(product.inStock);
    setStockCount(String(product.stockCount || 1));
    setLeadTime(product.leadTime);
    setDimensions(product.dimensions);
    setMaterial(product.material);
    setWarranty(product.warranty);
    setShortDescription(product.shortDescription);
    setFeaturesText(product.features.join("\n"));
    setThumbnail(product.thumbnail || "");
    setThumbnailUrlInput("");
    setImageUrlInput("");
    setImages(product.images || []);
    setFormError("");
    setModalOpen(true);
  };

  const handleCategoryChange = (nextSlug: string) => {
    setCategorySlug(nextSlug);
    if (!editingProduct) {
      setSku(suggestSku(nextSlug));
    }
  };

  const handleThumbnailUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setThumbnail(compressed);
    } catch {
      setFormError("Unable to process the selected thumbnail image.");
    }
    e.target.value = "";
  };

  const handleSetThumbnailUrl = () => {
    const trimmed = thumbnailUrlInput.trim();
    if (!trimmed) return;
    setThumbnail(trimmed);
    setThumbnailUrlInput("");
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    try {
      const compressed = await Promise.all(files.slice(0, 5).map(compressImageFile));
      setImages((prev) => [...prev, ...compressed].slice(0, 6));
    } catch {
      setFormError("Unable to process one of the selected image files.");
    }
    e.target.value = "";
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setImages((prev) => [...prev, trimmed].slice(0, 6));
    setImageUrlInput("");
  };

  const togglePresetImage = (src: string) => {
    setImages((prev) =>
      prev.includes(src) ? prev.filter((item) => item !== src) : [...prev, src].slice(0, 6)
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    const numericPrice = Number(price);
    if (!name.trim()) {
      setFormError("Please enter a product name.");
      return;
    }
    if (!sku.trim()) {
      setFormError("Please enter a SKU code.");
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFormError("Please enter a valid selling price greater than 0.");
      return;
    }
    if (!shortDescription.trim()) {
      setFormError("Please enter a short description.");
      return;
    }

    const features = featuresText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      name,
      sku,
      categorySlug,
      powerType,
      price: numericPrice,
      compareAtPrice: compareAtPrice ? Number(compareAtPrice) : undefined,
      inStock,
      stockCount: Number(stockCount) || 1,
      leadTime,
      dimensions,
      material,
      warranty,
      shortDescription,
      features,
      thumbnail,
      images,
    };

    if (editingProduct) {
      const updated = updateProduct(editingProduct.id, payload);
      if (updated) {
        setStatusNotice({ mode: "updated", item: updated });
      }
    } else {
      const created = addProduct(payload);
      setStatusNotice({ mode: "added", item: created });
    }

    setModalOpen(false);
    setEditingProduct(null);
    resetForm();
  };

  const rows = allProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AdminShell
      title="Products Management"
      subtitle={`Manage catalog SKUs (${allProducts.length} total, ${customProducts.length} added via Admin). New products immediately appear in Shop.`}
      action={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#13233A] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-slate-800"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Product</span>
          </button>
          <Link
            href="/shop"
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            View Shop
          </Link>
        </div>
      }
    >
      {statusNotice && (
        <div className="mb-4 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 text-xs text-emerald-950 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">
                {statusNotice.mode === "updated" ? "Updated" : "Added"} &ldquo;{statusNotice.item.name}&rdquo; ({statusNotice.item.sku})
              </div>
              <div className="text-emerald-800 mt-0.5">
                Changes are now live in Shop, Category pages, and Search.
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href="/shop"
              className="rounded-lg bg-emerald-700 px-3 py-1.5 font-bold text-white hover:bg-emerald-800"
            >
              Open in Shop &rarr;
            </Link>
            <Link
              href={`/products/${statusNotice.item.slug}`}
              className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 font-semibold text-emerald-900 hover:bg-emerald-100"
            >
              Product Page
            </Link>
            <button
              type="button"
              onClick={() => setStatusNotice(null)}
              aria-label="Dismiss notice"
              className="rounded-md p-1 text-emerald-700 hover:bg-emerald-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by SKU, name, or category..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-[#13233A] focus:outline-none"
            />
          </div>
          <span className="text-xs font-medium text-slate-500">
            Showing {rows.length} of {allProducts.length} products
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-3 py-2.5">SKU</th>
                <th className="px-3 py-2.5">Product Name</th>
                <th className="px-3 py-2.5">Category</th>
                <th className="px-3 py-2.5">Power</th>
                <th className="px-3 py-2.5">Price</th>
                <th className="px-3 py-2.5">Stock</th>
                <th className="px-3 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-3 py-3 font-mono text-slate-600 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {(p.thumbnail || p.images?.[0]) && (
                        <img
                          src={p.thumbnail || p.images?.[0]}
                          alt={p.name}
                          className="h-8 w-8 rounded border border-slate-200 object-cover shrink-0"
                        />
                      )}
                      <span>{p.sku}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-semibold text-slate-900">
                    <div className="flex items-center gap-2">
                      <Link href={`/products/${p.slug}`} className="hover:text-orange-700">
                        {p.name}
                      </Link>
                      {p.isCustom && (
                        <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold uppercase text-blue-700 border border-blue-200">
                          Added
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-slate-600">{p.categoryName}</td>
                  <td className="px-3 py-3 text-slate-600">{p.powerType}</td>
                  <td className="px-3 py-3 font-semibold text-slate-900 whitespace-nowrap">
                    {formatINR(p.price)}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span
                      className={`rounded-full px-2 py-0.5 font-semibold ${
                        p.inStock ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {p.inStock ? `${p.stockCount} Ready` : "Made to Order"}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(p)}
                        className="inline-flex items-center gap-1 font-semibold text-[#13233A] hover:text-[#8F471F]"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                      <Link
                        href={`/products/${p.slug}`}
                        className="font-semibold text-[#8F471F] hover:underline"
                      >
                        View
                      </Link>
                      {p.isCustom && (
                        <button
                          type="button"
                          onClick={() => deleteCustomProduct(p.id)}
                          aria-label={`Delete ${p.name}`}
                          className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingProduct ? "Edit Equipment SKU" : "Add New Equipment Product"}
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h2 className="text-base font-extrabold text-[#13233A]">
                  {editingProduct ? "Edit Equipment SKU" : "Add New Equipment SKU"}
                </h2>
                <p className="text-xs text-slate-500">
                  {editingProduct
                    ? "Updates sync immediately across Shop, Category pages, and Product pages."
                    : "Saved products immediately publish to /shop, /products, and product detail pages."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50 hover:text-[#13233A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
              {formError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  {formError}
                </div>
              )}

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#13233A] mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., 4-Tray Digital Convection Oven"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#13233A] mb-1">Category *</label>
                  <select
                    value={categorySlug}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#13233A] mb-1">SKU Code *</label>
                  <input
                    type="text"
                    required
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    placeholder="HKW-BK-081"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs uppercase focus:border-[#13233A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#13233A] mb-1">
                    Selling Price (₹) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="65000"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#13233A] mb-1">
                    Compare-At MRP (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={compareAtPrice}
                    onChange={(e) => setCompareAtPrice(e.target.value)}
                    placeholder="78000 (optional)"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#13233A] mb-1">Power Type *</label>
                  <select
                    value={powerType}
                    onChange={(e) => setPowerType(e.target.value as typeof powerType)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
                  >
                    <option value="Electric">Electric</option>
                    <option value="Gas">Gas</option>
                    <option value="Manual / SS304">Manual / SS304</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#13233A] mb-1">Availability</label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setInStock((v) => !v)}
                      className={`rounded-lg border px-3 py-2 font-semibold transition-colors ${
                        inStock
                          ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                          : "border-amber-300 bg-amber-50 text-amber-800"
                      }`}
                    >
                      {inStock ? "In Stock" : "Made to Order"}
                    </button>
                    {inStock && (
                      <input
                        type="number"
                        min="1"
                        value={stockCount}
                        onChange={(e) => setStockCount(e.target.value)}
                        aria-label="Stock quantity"
                        className="w-20 rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
                      />
                    )}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#13233A] mb-1">Dimensions</label>
                  <input
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="1200 x 800 x 850 mm"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs focus:border-[#13233A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#13233A] mb-1">Material Grade</label>
                  <input
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#13233A] mb-1">Lead Time</label>
                  <input
                    type="text"
                    value={leadTime}
                    onChange={(e) => setLeadTime(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#13233A] mb-1">Warranty</label>
                  <input
                    type="text"
                    value={warranty}
                    onChange={(e) => setWarranty(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#13233A] mb-1">
                    Short Description *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={shortDescription}
                    onChange={(e) => setShortDescription(e.target.value)}
                    placeholder="Concise commercial summary shown on Shop card and Product page..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#13233A] mb-1">
                    Key Features (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    placeholder={"Digital PID temperature controller\nHeavy-duty AISI 304 stainless steel body\nInsulated chamber with tempered glass door"}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
                  />
                </div>

                {/* Shop Card Thumbnail Section */}
                <div className="sm:col-span-2 rounded-xl border border-orange-200/80 bg-orange-50/30 p-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <label className="inline-flex items-center gap-1.5 font-bold text-[#13233A]">
                        <ImagePlus className="h-4 w-4 text-[#8F471F]" />
                        <span>Shop Card Thumbnail (shown on /shop card)</span>
                      </label>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Primary cover image displayed on Shop cards &amp; Search results.
                      </p>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-[#13233A] hover:border-[#13233A]">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Upload Thumbnail</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleThumbnailUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 sm:items-start">
                    {thumbnail && (
                      <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg border border-slate-300 bg-white">
                        <img
                          src={thumbnail}
                          alt="Shop thumbnail preview"
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setThumbnail("")}
                          aria-label="Remove shop thumbnail"
                          className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-950/75 text-white hover:bg-red-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    )}

                    <div className="flex-1 min-w-0 space-y-2.5">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={thumbnailUrlInput}
                          onChange={(e) => setThumbnailUrlInput(e.target.value)}
                          placeholder="Paste thumbnail URL (e.g., /images/cat-ovens.jpg)"
                          className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs focus:border-[#13233A] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleSetThumbnailUrl}
                          className="shrink-0 rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white hover:bg-slate-800"
                        >
                          Set
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {STUDIO_IMAGE_PRESETS.map((preset) => {
                          const active = thumbnail === preset.src;
                          return (
                            <button
                              key={`thumb-${preset.src}`}
                              type="button"
                              onClick={() => setThumbnail(active ? "" : preset.src)}
                              className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                                active
                                  ? "border-[#8F471F] bg-[#8F471F] text-white"
                                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                              }`}
                            >
                              {preset.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Gallery Images Section */}
                <div className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-1.5 font-bold text-[#13233A]">
                      <ImagePlus className="h-4 w-4 text-[#8F471F]" />
                      <span>Product Images (up to 6 — optional, for product page gallery)</span>
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-[#13233A] hover:border-[#13233A]">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Upload from Device</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      placeholder="Or paste image URL (e.g., /images/cat-ovens.jpg)"
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs focus:border-[#13233A] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white hover:bg-slate-800"
                    >
                      Add URL
                    </button>
                  </div>

                  <div>
                    <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Quick Studio Image Presets
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {STUDIO_IMAGE_PRESETS.map((preset) => {
                        const active = images.includes(preset.src);
                        return (
                          <button
                            key={preset.src}
                            type="button"
                            onClick={() => togglePresetImage(preset.src)}
                            className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                              active
                                ? "border-[#13233A] bg-[#13233A] text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {images.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {images.map((src, idx) => (
                        <div
                          key={`${src.slice(0, 24)}-${idx}`}
                          className="relative h-16 w-16 overflow-hidden rounded-lg border border-slate-300 bg-white"
                        >
                          <img src={src} alt={`Selected ${idx + 1}`} className="h-full w-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                            aria-label="Remove image"
                            className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950/75 text-white hover:bg-red-600"
                          >
                            <X className="h-2.5 w-2.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#13233A] px-5 py-2 text-xs font-bold text-white hover:bg-slate-800"
                >
                  {editingProduct ? "Save Changes" : "Publish to Shop"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
