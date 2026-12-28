export type Brand = {
  id: string;
  name: string;
  category: string;
  logoColor: string;
  tagline: string;
  offers: string;
  rating: number;
};

export type NearbyStore = {
  id: string;
  name: string;
  brand: string;
  address: string;
  distanceKm: number;
  openUntil: string;
  rating: number;
  categories: string[];
  emiAvailable: boolean;
};

export const TOP_BRANDS: Brand[] = [
  {
    id: "apple",
    name: "Apple",
    category: "Electronics",
    logoColor: "#111827",
    tagline: "iPhone, Mac & iPad",
    offers: "0% EMI up to 24 months",
    rating: 4.9,
  },
  {
    id: "samsung",
    name: "Samsung",
    category: "Electronics",
    logoColor: "#1428A0",
    tagline: "Galaxy phones & TVs",
    offers: "Instant approval on eligible funds",
    rating: 4.7,
  },
  {
    id: "google",
    name: "Google",
    category: "Electronics",
    logoColor: "#4285F4",
    tagline: "Pixel phones",
    offers: "No-cost EMI from 3 months",
    rating: 4.8,
  },
  {
    id: "oneplus",
    name: "OnePlus",
    category: "Electronics",
    logoColor: "#EB0029",
    tagline: "Flagship killers",
    offers: "Zero down payment",
    rating: 4.6,
  },
  {
    id: "sony",
    name: "Sony",
    category: "Electronics",
    logoColor: "#000000",
    tagline: "Audio & cameras",
    offers: "Flexible 0% tenures",
    rating: 4.5,
  },
  {
    id: "royal-enfield",
    name: "Royal Enfield",
    category: "Two-wheelers",
    logoColor: "#C41E3A",
    tagline: "Classic & Hunter",
    offers: "Ride now, repay monthly",
    rating: 4.7,
  },
  {
    id: "boat",
    name: "boAt",
    category: "Audio",
    logoColor: "#E21B26",
    tagline: "Wearables & audio",
    offers: "Starting ₹499/mo",
    rating: 4.3,
  },
  {
    id: "lg",
    name: "LG",
    category: "Appliances",
    logoColor: "#A50034",
    tagline: "Home appliances",
    offers: "No CIBIL check",
    rating: 4.4,
  },
];

export const NEARBY_STORES: NearbyStore[] = [
  {
    id: "croma-saket",
    name: "Croma Saket",
    brand: "Croma",
    address: "Select Citywalk, Saket, New Delhi",
    distanceKm: 1.2,
    openUntil: "10:00 PM",
    rating: 4.5,
    categories: ["Phones", "Laptops", "Appliances"],
    emiAvailable: true,
  },
  {
    id: "reliance-digital-nehru",
    name: "Reliance Digital",
    brand: "Reliance Digital",
    address: "Nehru Place Metro Station, New Delhi",
    distanceKm: 2.4,
    openUntil: "9:30 PM",
    rating: 4.3,
    categories: ["Phones", "Gadgets"],
    emiAvailable: true,
  },
  {
    id: "apple-bkk",
    name: "Apple BKC Experience",
    brand: "Apple",
    address: "Bandra Kurla Complex, Mumbai",
    distanceKm: 3.1,
    openUntil: "9:00 PM",
    rating: 4.8,
    categories: ["iPhone", "Mac", "Watch"],
    emiAvailable: true,
  },
  {
    id: "vijay-sales",
    name: "Vijay Sales",
    brand: "Vijay Sales",
    address: "Andheri West, Mumbai",
    distanceKm: 4.0,
    openUntil: "10:00 PM",
    rating: 4.2,
    categories: ["TVs", "ACs", "Phones"],
    emiAvailable: true,
  },
  {
    id: "poorvika",
    name: "Poorvika Mobiles",
    brand: "Poorvika",
    address: "T. Nagar, Chennai",
    distanceKm: 1.8,
    openUntil: "9:00 PM",
    rating: 4.4,
    categories: ["Mobiles", "Accessories"],
    emiAvailable: true,
  },
  {
    id: "re-showroom",
    name: "Royal Enfield Showroom",
    brand: "Royal Enfield",
    address: "MG Road, Bengaluru",
    distanceKm: 2.7,
    openUntil: "8:00 PM",
    rating: 4.6,
    categories: ["Bikes", "Apparel"],
    emiAvailable: true,
  },
];

export function filterBrands(query?: string) {
  const q = query?.trim().toLowerCase();
  if (!q) return TOP_BRANDS;
  return TOP_BRANDS.filter(
    (brand) =>
      brand.name.toLowerCase().includes(q) ||
      brand.category.toLowerCase().includes(q) ||
      brand.tagline.toLowerCase().includes(q),
  );
}

export function filterStores(query?: string) {
  const q = query?.trim().toLowerCase();
  if (!q) return NEARBY_STORES;
  return NEARBY_STORES.filter(
    (store) =>
      store.name.toLowerCase().includes(q) ||
      store.brand.toLowerCase().includes(q) ||
      store.address.toLowerCase().includes(q) ||
      store.categories.some((category) => category.toLowerCase().includes(q)),
  );
}
