import type {
  ApiError,
  CheckoutPayload,
  CheckoutResult,
  ProductDetail,
  ProductSummary,
} from "@/lib/types";

async function request<T>(input: string, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  const payload = (await response.json()) as T | ApiError;

  if (!response.ok) {
    const error = payload as ApiError;
    throw new Error(error.message || error.error || "Something went wrong");
  }

  return payload as T;
}

export function fetchProducts(query?: string) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  const suffix = params.toString() ? `?${params}` : "";
  return request<{ products: ProductSummary[] }>(`/api/products${suffix}`);
}

export function fetchProduct(id: string) {
  return request<{ product: ProductDetail }>(`/api/products/${id}`);
}

export function submitCheckout(body: CheckoutPayload) {
  return request<{ checkout: CheckoutResult }>("/api/checkout", {
    method: "POST",
    body: JSON.stringify(body),
  });
}
