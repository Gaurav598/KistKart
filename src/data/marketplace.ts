import type { ProductDetail } from "@/lib/types";

const TENURES = [3, 6, 9, 12, 18, 24] as const;

function buildEmiPlans(price: number) {
  return TENURES.map((tenureMonths) => ({
    id: `${tenureMonths}m`,
    tenureMonths,
    monthlyEmi: Math.round(price / tenureMonths),
    interestRate: 0,
    processingFee: 0,
    label: `${tenureMonths} months`,
    recommended: tenureMonths === 12,
  }));
}

export const MARKETPLACE_PRODUCTS: ProductDetail[] = [
  {
    id: "pixel-10",
    name: "Google Pixel 10",
    brand: "Google",
    category: "phones",
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80",
    startingPrice: 79999,
    startingEmi: Math.round(79999 / 12),
    badge: "Featured",
    description:
      "Google’s latest Pixel with on-device AI, a pro-grade camera, and 7 years of OS updates. Shop with 0% interest, backed by your mutual funds.",
    highlights: [
      "Tensor G5 with Gemini on-device",
      "50MP pro camera system",
      "7 years of OS and security updates",
      "Zero down payment",
    ],
    variants: [
      { id: "pixel-10-128-obsidian", name: "128 GB · Obsidian", price: 79999, mrp: 84999, inStock: true },
      { id: "pixel-10-256-obsidian", name: "256 GB · Obsidian", price: 89999, mrp: 94999, inStock: true },
      { id: "pixel-10-256-porcelain", name: "256 GB · Porcelain", price: 89999, mrp: 94999, inStock: true },
    ],
    emiPlans: buildEmiPlans(79999),
  },
  {
    id: "iphone-17",
    name: "iPhone 17",
    brand: "Apple",
    category: "phones",
    image:
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=80",
    startingPrice: 79900,
    startingEmi: Math.round(79900 / 12),
    badge: "Best seller",
    description:
      "The newest iPhone with A19 performance, a brighter Super Retina display, and Apple Intelligence. Pay later on no-cost EMI while your MFs stay invested.",
    highlights: [
      "A19 chip and Apple Intelligence",
      "Super Retina XDR display",
      "Advanced dual-camera system",
      "0% interest for up to 24 months",
    ],
    variants: [
      { id: "ip17-128-black", name: "128 GB · Black", price: 79900, mrp: 82900, inStock: true },
      { id: "ip17-256-black", name: "256 GB · Black", price: 89900, mrp: 92900, inStock: true },
      { id: "ip17-256-blue", name: "256 GB · Blue", price: 89900, mrp: 92900, inStock: false },
    ],
    emiPlans: buildEmiPlans(79900),
  },
  {
    id: "iphone-17-promax",
    name: "iPhone 17 Pro Max",
    brand: "Apple",
    category: "phones",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
    startingPrice: 149900,
    startingEmi: Math.round(149900 / 12),
    badge: "Best seller",
    description:
      "Apple’s flagship with a pro camera system, larger battery, and the brightest iPhone display yet. Unlock it instantly with your mutual fund limit.",
    highlights: [
      "Pro camera system with 5x telephoto",
      "Largest iPhone battery to date",
      "Titanium design",
      "Instant approval on eligible MF holdings",
    ],
    variants: [
      { id: "ip17pm-256-natural", name: "256 GB · Natural Titanium", price: 149900, mrp: 154900, inStock: true },
      { id: "ip17pm-512-natural", name: "512 GB · Natural Titanium", price: 169900, mrp: 174900, inStock: true },
      { id: "ip17pm-256-blue", name: "256 GB · Blue Titanium", price: 149900, mrp: 154900, inStock: true },
    ],
    emiPlans: buildEmiPlans(149900),
  },
  {
    id: "galaxy-s25-ultra",
    name: "Galaxy S25 Ultra",
    brand: "Samsung",
    category: "phones",
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=1200&q=80",
    startingPrice: 129999,
    startingEmi: Math.round(129999 / 12),
    badge: "Instant approval",
    description:
      "Samsung’s Ultra flagship with a 200MP camera, built-in S Pen, and Galaxy AI. Get it with zero down payment.",
    highlights: [
      "200MP camera + S Pen",
      "Galaxy AI writing and photo tools",
      "5000mAh battery",
      "No CIBIL check required",
    ],
    variants: [
      { id: "s25u-256-black", name: "256 GB · Titanium Black", price: 129999, mrp: 134999, inStock: true },
      { id: "s25u-512-black", name: "512 GB · Titanium Black", price: 141999, mrp: 146999, inStock: true },
      { id: "s25u-256-silver", name: "256 GB · Titanium Silver", price: 129999, mrp: 134999, inStock: true },
    ],
    emiPlans: buildEmiPlans(129999),
  },
  {
    id: "macbook-pro-14",
    name: "MacBook Pro 14",
    brand: "Apple",
    category: "laptops",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    startingPrice: 169900,
    startingEmi: Math.round(169900 / 12),
    badge: "0% · 12 months",
    description:
      "M4 Pro performance in a 14-inch Liquid Retina XDR chassis. Spread the cost across 3–24 months while your mutual funds keep compounding.",
    highlights: [
      "Apple M4 Pro",
      "Liquid Retina XDR display",
      "Up to 18 hours of battery",
      "0% interest, no foreclosure charges",
    ],
    variants: [
      { id: "mbp14-m4-16-512", name: "M4 · 16GB · 512GB", price: 169900, mrp: 179900, inStock: true },
      { id: "mbp14-m4pro-24-1tb", name: "M4 Pro · 24GB · 1TB", price: 219900, mrp: 229900, inStock: true },
      { id: "mbp14-m4-space", name: "M4 · Space Black", price: 169900, mrp: 179900, inStock: true },
    ],
    emiPlans: buildEmiPlans(169900),
  },
  {
    id: "oneplus-15",
    name: "OnePlus 15",
    brand: "OnePlus",
    category: "phones",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
    startingPrice: 64999,
    startingEmi: Math.round(64999 / 12),
    badge: "Best deal",
    description:
      "Flagship Snapdragon performance, a 2K display, and 100W SUPERVOOC charging — without touching your credit score.",
    highlights: [
      "Snapdragon 8 Elite",
      "2K 144Hz display",
      "100W SUPERVOOC charging",
      "Instant approval on eligible funds",
    ],
    variants: [
      { id: "op15-256-black", name: "256 GB · Silk Black", price: 64999, mrp: 69999, inStock: true },
      { id: "op15-512-black", name: "512 GB · Silk Black", price: 71999, mrp: 76999, inStock: true },
      { id: "op15-256-green", name: "256 GB · Glimmer Green", price: 64999, mrp: 69999, inStock: true },
    ],
    emiPlans: buildEmiPlans(64999),
  },
  {
    id: "ipad-air",
    name: "iPad Air",
    brand: "Apple",
    category: "tablets",
    image:
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=1200&q=80",
    startingPrice: 59900,
    startingEmi: Math.round(59900 / 12),
    description:
      "Thin, fast, and built for Apple Pencil Pro. A lighter EMI than selling your SIPs.",
    highlights: [
      "M3 chip",
      "11-inch Liquid Retina",
      "Apple Pencil Pro support",
      "No-cost EMI from 3 months",
    ],
    variants: [
      { id: "ipadair-128-blue", name: "128 GB · Blue", price: 59900, mrp: 64900, inStock: true },
      { id: "ipadair-256-blue", name: "256 GB · Blue", price: 74900, mrp: 79900, inStock: true },
      { id: "ipadair-128-star", name: "128 GB · Starlight", price: 59900, mrp: 64900, inStock: true },
    ],
    emiPlans: buildEmiPlans(59900),
  },
  {
    id: "re-classic-350",
    name: "Royal Enfield Classic 350",
    brand: "Royal Enfield",
    category: "two-wheelers",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
    startingPrice: 193000,
    startingEmi: Math.round(193000 / 12),
    badge: "Customer favourite",
    description:
      "The iconic Classic 350 — a favourite for mutual-fund-backed EMI. Pledge units, ride home, keep earning on your portfolio.",
    highlights: [
      "349cc J-series engine",
      "Dual-channel ABS",
      "Tripper dash and USB",
      "Flexible tenure up to 24 months at 0%",
    ],
    variants: [
      { id: "re350-halo", name: "Halcyon Black", price: 193000, mrp: 198000, inStock: true },
      { id: "re350-chrome", name: "Chrome Red", price: 215000, mrp: 220000, inStock: true },
      { id: "re350-signals", name: "Signals Marsh Grey", price: 197000, mrp: 202000, inStock: true },
    ],
    emiPlans: buildEmiPlans(193000),
  },
];

export function listProducts(query?: string, category?: string) {
  const q = query?.trim().toLowerCase();
  return MARKETPLACE_PRODUCTS.filter((product) => {
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.brand.toLowerCase().includes(q) ||
      product.category.includes(q);
    const matchesCategory = !category || product.category === category;
    return matchesQuery && matchesCategory;
  }).map(
    ({
      id,
      name,
      brand,
      category: productCategory,
      image,
      startingPrice,
      startingEmi,
      badge,
    }) => ({
      id,
      name,
      brand,
      category: productCategory,
      image,
      startingPrice,
      startingEmi,
      badge,
    }),
  );
}

export function getProduct(id: string) {
  return MARKETPLACE_PRODUCTS.find((product) => product.id === id) ?? null;
}

export function getPlansForPrice(price: number) {
  return buildEmiPlans(price);
}
