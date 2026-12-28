export type ShopTab = "brands" | "nearby" | "marketplace";

export type ProductCategory = "phones" | "laptops" | "two-wheelers" | "tablets";

export type ProductVariant = {
  id: string;
  name: string;
  price: number;
  mrp?: number;
  inStock: boolean;
};

export type EmiPlan = {
  id: string;
  tenureMonths: number;
  monthlyEmi: number;
  interestRate: number;
  processingFee: number;
  label: string;
  recommended?: boolean;
};

export type ProductSummary = {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  image: string;
  startingPrice: number;
  startingEmi: number;
  badge?: string;
};

export type ProductDetail = ProductSummary & {
  description: string;
  highlights: string[];
  variants: ProductVariant[];
  emiPlans: EmiPlan[];
};

export type ApiError = {
  error: string;
  message: string;
};

export type CheckoutPayload = {
  productId: string;
  variantId: string;
  planId: string;
};

export type CheckoutResult = {
  orderId: string;
  product: ProductDetail;
  variant: ProductVariant;
  plan: EmiPlan;
  totalAmount: number;
  firstEmiDate: string;
};
