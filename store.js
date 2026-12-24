const STORE_KEY = 'bloom_beyond_data_v11';
const ADMIN_AUTH_KEY = 'bloom_admin_unlocked_v11';

const FALLBACK_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='100%25' height='100%25' fill='%23ffe4e6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23be123c' font-family='sans-serif' font-size='22'%3EBloom %26 Beyond%3C/text%3E%3C/svg%3E";

const DEFAULT_STORE_DATA = {
  adminPass: "1234",
  courierCharge: 99,
  courierNote: "Courier charge fixed nahi hai — pin code aur parcel weight ke hisaab se +/- (kam ya zyada) ho sakta hai.",
  pincodeRates: [
    { pincode: "110001", charge: 120, area: "Delhi NCR" },
    { pincode: "122001", charge: 130, area: "Haryana (Gurugram)" },
    { pincode: "700001", charge: 160, area: "Kolkata" },
    { pincode: "302001", charge: 140, area: "Rajasthan (Jaipur)" },
    { pincode: "560001", charge: 170, area: "Bengaluru" }
  ],
  coupons: [
    { code: "FLAT5", type: "flat", value: 5, active: true, startAt: "", expiresAt: "" },
    { code: "FLAT20", type: "flat", value: 20, active: true, startAt: "", expiresAt: "" }
  ],
  categories: ["Flowers", "Guldasta", "Hampers", "Kitchen", "Baby Boy", "Baby Girl"],
  brandName: "Bloom & Beyond",
  siteTitle: "Bloom & Beyond — Floral & Gift Studio",
  logoImg: "",
  heroBadge: "Fresh Floral & Gift Studio",
  heroTitle: "Handcrafted Blooms & Gifts for Every Moment",
  heroSubtitle: "Fresh flowers, guldasta, luxury hampers, kitchen sets & baby gifts crafted with love.",
  heroSlides: [
    "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?auto=format&fit=crop&w=900&q=80"
  ],
  aboutHeading: "About Our Studio",
  aboutText: "Welcome to Bloom & Beyond! We create handcrafted bouquets, guldasta, floral hampers, kitchen sets, and baby gifts.",
  aboutImg: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=80",
  statCustomers: "500+",
  statFreshness: "100%",
  footerTagline: "Spreading joy with handpicked flowers, guldasta, and curated gift hampers.",
  phone: "+91 98765 43210",
  email: "hello@bloomandbeyond.in",
  address: "India Delivery Studio",
  instagram: "https://www.instagram.com/bloom_and_beyond_1110",
  facebook: "https://www.facebook.com/",
  whatsapp: "https://wa.me/919876543210",
  youtube: "",
  mapUrl: "https://www.google.com/maps?q=India&output=embed",
  products: [
    { id: 1, name: "Blush Rose Bouquet", price: 1299, stockMode: "limited", stock: 10, category: "Flowers", about: "12 fresh pink roses with wrap.", img: "https://images.unsplash.com/photo-1548094990-c16ca90f1f0d?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Royal Red Guldasta", price: 999, stockMode: "stock5", stock: 5, category: "Guldasta", about: "Traditional festive guldasta.", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Sunflower Sunshine", price: 899, stockMode: "limited", stock: 8, category: "Flowers", about: "Bright farm-fresh sunflowers.", img: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Luxury Floral Box", price: 1999, stockMode: "stock5", stock: 5, category: "Hampers", about: "Velvet box arrangement with ribbon.", img: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80" },
    { id: 5, name: "Pastel Tulip Wrap", price: 1599, stockMode: "limited", stock: 6, category: "Flowers", about: "Soft seasonal tulips wrap.", img: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Ceramic Kitchen Gift Set", price: 1499, stockMode: "stock5", stock: 5, category: "Kitchen", about: "Tableware gift set for home.", img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80" },
    { id: 7, name: "Wedding Shagun Guldasta", price: 2199, stockMode: "limited", stock: 4, category: "Guldasta", about: "Grand guldasta for ceremonies.", img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80" },
    { id: 8, name: "Aromatic Tea & Mug Hamper", price: 1199, stockMode: "stock5", stock: 5, category: "Kitchen", about: "Cozy tea & mug gift hamper.", img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80" }
  ],
  orders: []
};

function normalizeStore(raw) {
  const merged = { ...DEFAULT_STORE_DATA, ...(raw || {}) };
  merged.adminPass = merged.adminPass || "1234";
  merged.courierCharge = Math.max(0, Number(merged.courierCharge ?? 99));
  merged.courierNote = (merged.courierNote || DEFAULT_STORE_DATA.courierNote).trim();
  merged.pincodeRates = Array.isArray(merged.pincodeRates)
    ? merged.pincodeRates
        .map(r => ({
          pincode: String(r.pincode || '').trim(),
          charge: Math.max(0, Number(r.charge ?? 0)),
          area: String(r.area || '').trim()
        }))
        .filter(r => r.pincode)
    : [...DEFAULT_STORE_DATA.pincodeRates];
  merged.coupons = Array.isArray(merged.coupons)
    ? merged.coupons
        .map(c => ({
          code: String(c.code || '').trim().toUpperCase(),
          type: c.type === 'percent' ? 'percent' : 'flat',
          value: Math.max(0, Number(c.value ?? 0)),
          active: c.active !== false,
          startAt: String(c.startAt || '').trim(),
          expiresAt: String(c.expiresAt || '').trim()
        }))
        .filter(c => c.code)
    : [...DEFAULT_STORE_DATA.coupons];
  merged.brandName = (merged.brandName || DEFAULT_STORE_DATA.brandName).trim();
  merged.siteTitle = (merged.siteTitle || `${merged.brandName} — Floral & Gift Studio`).trim();
  merged.categories = Array.isArray(merged.categories) && merged.categories.length
    ? merged.categories
    : [...DEFAULT_STORE_DATA.categories];
  merged.heroSlides = Array.isArray(merged.heroSlides)
    ? [merged.heroSlides[0] || "", merged.heroSlides[1] || "", merged.heroSlides[2] || ""]
    : [...DEFAULT_STORE_DATA.heroSlides];
  merged.products = Array.isArray(merged.products) ? merged.products : [];
  merged.orders = Array.isArray(merged.orders)
    ? merged.orders.map(o => ({ ...o, createdAt: o.createdAt || Date.parse(o.date) || Date.now() }))
    : [];
  return merged;
}

function loadStoreData() {
  const saved = localStorage.getItem(STORE_KEY);
  if (!saved) {
    const init = structuredClone(DEFAULT_STORE_DATA);
    localStorage.setItem(STORE_KEY, JSON.stringify(init));
    return init;
  }
  try {
    return normalizeStore(JSON.parse(saved));
  } catch {
    return structuredClone(DEFAULT_STORE_DATA);
  }
}

function saveStoreData(data) {
  const normalized = normalizeStore(data);
  localStorage.setItem(STORE_KEY, JSON.stringify(normalized));
  return normalized;
}

function resolveCourierByPincode(data, pincode) {
  const cleanPin = String(pincode || '').trim();
  const match = (data.pincodeRates || []).find(r => r.pincode === cleanPin);
  if (match) {
    return { charge: Number(match.charge ?? 0), matched: true, area: match.area || `Pin ${cleanPin}` };
  }
  return { charge: Number(data.courierCharge ?? 0), matched: false, area: "Default Courier" };
}

function getCouponScheduleState(coupon, nowMs = Date.now()) {
  const startMs = coupon.startAt ? Date.parse(coupon.startAt) : NaN;
  const endMs = coupon.expiresAt ? Date.parse(coupon.expiresAt) : NaN;
  if (!Number.isNaN(startMs) && nowMs < startMs) return 'scheduled';
  if (!Number.isNaN(endMs) && nowMs > endMs) return 'expired';
  return 'live';
}

function calculateCouponDiscount(data, code, subtotal, nowMs = Date.now()) {
  const clean = String(code || '').trim().toUpperCase();
  const sub = Math.max(0, Number(subtotal || 0));
  if (!clean) return { valid: false, code: "", discount: 0, label: "Enter coupon code" };

  const found = (data.coupons || []).find(c => c.code.toUpperCase() === clean);
  if (!found) return { valid: false, code: clean, discount: 0, label: `Invalid coupon "${clean}".` };
  if (found.active === false) return { valid: false, code: clean, discount: 0, label: `Coupon "${clean}" inactive hai.` };

  const state = getCouponScheduleState(found, nowMs);
  if (state === 'scheduled') return { valid: false, code: clean, discount: 0, label: `Coupon "${clean}" abhi shuru nahi hua.` };
  if (state === 'expired') return { valid: false, code: clean, discount: 0, label: `Coupon "${clean}" expire ho chuka hai.` };

  const rawDiscount = found.type === 'percent'
    ? Math.round((sub * Number(found.value || 0)) / 100)
    : Number(found.value || 0);
  const discount = Math.min(sub, Math.max(0, rawDiscount));
  const label = found.type === 'percent' ? `${found.value}% OFF` : `₹${found.value} OFF`;
  return { valid: true, code: found.code, discount, label };
}
