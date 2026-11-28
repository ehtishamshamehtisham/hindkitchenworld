export interface OrderItem {
  sku: string;
  name: string;
  qty: number;
  unitPrice: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  customerName: string;
  companyName: string;
  email: string;
  status: "Delivered" | "In Transit" | "Fabrication" | "Confirmed";
  paymentStatus: "Paid" | "50% Advance" | "Pending";
  total: number;
  shippingAddress: string;
  trackingNumber: string;
  estimatedDelivery: string;
  items: OrderItem[];
}

export interface AddressRecord {
  id: string;
  label: string;
  recipient: string;
  company: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
  gstin?: string;
  isDefault?: boolean;
}

export interface CustomerRecord {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  ordersCount: number;
  totalSpent: number;
  segment: "Hotel & Resort" | "Cloud Kitchen" | "Bakery" | "QSR Chain";
}

export interface QuoteRecord {
  id: string;
  company: string;
  contactName: string;
  email: string;
  phone: string;
  projectType: string;
  estimatedBudget: string;
  status: "New" | "Quoted" | "Approved" | "Follow-Up";
  requestedAt: string;
  notes: string;
}

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  channel: "Contact Form" | "Support Ticket" | "Custom CAD";
  status: "Open" | "In Progress" | "Resolved";
  createdAt: string;
}

export const MOCK_ORDERS: OrderRecord[] = [
  {
    id: "HKW-2026-1048",
    date: "2026-11-18",
    customerName: "Aarav Mehta",
    companyName: "Crust & Crumb Artisans Pvt Ltd",
    email: "procurement@crustandcrumb.in",
    status: "In Transit",
    paymentStatus: "Paid",
    total: 207000,
    shippingAddress: "Plot 42, Okhla Industrial Estate Phase III, New Delhi 110020",
    trackingNumber: "HKW-FRT-88412",
    estimatedDelivery: "2026-11-30",
    items: [
      { sku: "HKW-BO-306E", name: "3-Deck 6-Tray Electric Bakery Deck Oven", qty: 1, unitPrice: 128500 },
      { sku: "HKW-DP-030S", name: "30 kg Dual-Speed Spiral Dough Mixer", qty: 1, unitPrice: 78500 },
    ],
  },
  {
    id: "HKW-2026-1039",
    date: "2026-11-05",
    customerName: "Rohan Kapoor",
    companyName: "Spice Route Cloud Kitchens",
    email: "ops@spiceroutekitchens.com",
    status: "Delivered",
    paymentStatus: "Paid",
    total: 123500,
    shippingAddress: "Unit 12, Andheri East Logistics Hub, Mumbai 400069",
    trackingNumber: "HKW-FRT-87904",
    estimatedDelivery: "2026-11-12",
    items: [
      { sku: "HKW-CK-600G", name: "6-Burner Heavy Duty Continental Gas Range with Oven", qty: 1, unitPrice: 94000 },
      { sku: "HKW-SW-200D", name: "Double Bowl Commercial Pot-Wash Sink with Drainboard", qty: 1, unitPrice: 29500 },
    ],
  },
  {
    id: "HKW-2026-1024",
    date: "2026-10-22",
    customerName: "Farhan Siddiqui",
    companyName: "Al-Bait Shawarma & Grill",
    email: "farhan@albaitgrill.in",
    status: "Fabrication",
    paymentStatus: "50% Advance",
    total: 55000,
    shippingAddress: "19 MG Road Food Court, Bengaluru 560001",
    trackingNumber: "HKW-FAB-44109",
    estimatedDelivery: "2026-12-04",
    items: [
      { sku: "HKW-SH-004G", name: "4-Burner Commercial Gas Shawarma Machine (60kg)", qty: 1, unitPrice: 36500 },
      { sku: "HKW-SS-150T", name: "1500mm Heavy-Duty SS-304 Work Table with Undershelf", qty: 1, unitPrice: 18500 },
    ],
  },
];

export const MOCK_ADDRESSES: AddressRecord[] = [
  {
    id: "addr-1",
    label: "Central Commissary",
    recipient: "Aarav Mehta",
    company: "Crust & Crumb Artisans Pvt Ltd",
    phone: "+91 98110 44219",
    line1: "Plot 42, Okhla Industrial Estate Phase III",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110020",
    gstin: "07AABCC1234D1Z5",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Flagship Cafe Outlet",
    recipient: "Neha Sharma",
    company: "Crust & Crumb Artisans Pvt Ltd",
    phone: "+91 98110 44288",
    line1: "SCO 18, CyberHub Annex, DLF Phase II",
    city: "Gurugram",
    state: "Haryana",
    pincode: "122002",
    gstin: "06AABCC1234D1Z7",
  },
];

export const MOCK_CUSTOMERS: CustomerRecord[] = [
  {
    id: "cust-1",
    name: "Aarav Mehta",
    company: "Crust & Crumb Artisans Pvt Ltd",
    email: "procurement@crustandcrumb.in",
    phone: "+91 98110 44219",
    city: "New Delhi",
    ordersCount: 6,
    totalSpent: 742000,
    segment: "Bakery",
  },
  {
    id: "cust-2",
    name: "Rohan Kapoor",
    company: "Spice Route Cloud Kitchens",
    email: "ops@spiceroutekitchens.com",
    phone: "+91 98204 71200",
    city: "Mumbai",
    ordersCount: 11,
    totalSpent: 1485000,
    segment: "Cloud Kitchen",
  },
  {
    id: "cust-3",
    name: "Farhan Siddiqui",
    company: "Al-Bait Shawarma & Grill",
    email: "farhan@albaitgrill.in",
    phone: "+91 99001 33412",
    city: "Bengaluru",
    ordersCount: 4,
    totalSpent: 318000,
    segment: "QSR Chain",
  },
  {
    id: "cust-4",
    name: "Vikramaditya Singh",
    company: "Heritage Palace Resorts",
    email: "projects@heritagepalace.in",
    phone: "+91 98290 55410",
    city: "Jaipur",
    ordersCount: 3,
    totalSpent: 2150000,
    segment: "Hotel & Resort",
  },
];

export const MOCK_QUOTES: QuoteRecord[] = [
  {
    id: "QT-2026-412",
    company: "Heritage Palace Resorts",
    contactName: "Vikramaditya Singh",
    email: "projects@heritagepalace.in",
    phone: "+91 98290 55410",
    projectType: "Full Banquet Kitchen + Scullery",
    estimatedBudget: "₹18L – ₹25L",
    status: "Quoted",
    requestedAt: "2026-11-24",
    notes: "Needs 2D CAD exhaust hood layout + 900-series cooking island.",
  },
  {
    id: "QT-2026-415",
    company: "Boulangerie Nine",
    contactName: "Meera Nair",
    email: "meera@boulangerienine.in",
    phone: "+91 98450 22190",
    projectType: "Artisan Bakery Suite",
    estimatedBudget: "₹6L – ₹9L",
    status: "New",
    requestedAt: "2026-11-26",
    notes: "2x 3-deck ovens, 30kg spiral mixer, and 1200mm cold pastry showcase.",
  },
  {
    id: "QT-2026-408",
    company: "Urban Tandoor Express",
    contactName: "Karan Malhotra",
    email: "karan@urbantandoor.co",
    phone: "+91 98188 90211",
    projectType: "3-Outlet QSR Rollout",
    estimatedBudget: "₹10L – ₹14L",
    status: "Approved",
    requestedAt: "2026-11-19",
    notes: "Approved PO pending 50% fabrication advance.",
  },
];

export const MOCK_INQUIRIES: InquiryRecord[] = [
  {
    id: "INQ-904",
    name: "Sanjay Verma",
    email: "sanjay@vermacaterers.in",
    subject: "Custom SS-304 island table 2400x900mm with splashback",
    channel: "Custom CAD",
    status: "In Progress",
    createdAt: "2026-11-25",
  },
  {
    id: "INQ-905",
    name: "Priya Menon",
    email: "priya@cafebloom.in",
    subject: "3-Phase power requirement check for HKW-BO-306E",
    channel: "Support Ticket",
    status: "Open",
    createdAt: "2026-11-26",
  },
  {
    id: "INQ-899",
    name: "Zaid Qureshi",
    email: "zaid@levantbites.com",
    subject: "Dealer pricing for 5 Shawarma machines in Hyderabad",
    channel: "Contact Form",
    status: "Resolved",
    createdAt: "2026-11-21",
  },
];

