"use client";

import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { ProductGridSkeleton } from "@/components/loading-skeleton";
import { ProductGrid } from "@/components/product-grid";
import { SearchBar } from "@/components/search-bar";
import { fetchProducts } from "@/lib/api";
import type { ProductSummary } from "@/lib/types";
import { useEffect, useState } from "react";

type ProductsState = {
  key: string;
  products: ProductSummary[];
  loading: boolean;
  error: string | null;
};

export function MarketplaceSection() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const requestKey = `${debouncedQuery}::${reloadKey}`;
  const [state, setState] = useState<ProductsState>({
    key: requestKey,
    products: [],
    loading: true,
    error: null,
  });

  if (state.key !== requestKey) {
    setState({
      key: requestKey,
      products: [],
      loading: true,
      error: null,
    });
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let cancelled = false;

    fetchProducts(debouncedQuery)
      .then((data) => {
        if (cancelled) return;
        setState({
          key: requestKey,
          products: data.products,
          loading: false,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setState({
          key: requestKey,
          products: [],
          loading: false,
          error: err instanceof Error ? err.message : "Unable to load products.",
        });
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, reloadKey, requestKey]);

  const heading = debouncedQuery ? "Search results" : "Marketplace";
  const { products, loading, error } = state;

  return (
    <div className="flex flex-col gap-3">
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search phones, laptops, bikes..."
        label="Search marketplace products"
      />
      <div className="flex items-center justify-between gap-3">
        <p className="text-[20px] font-semibold leading-[1.2] tracking-[-0.018em] text-gray-900">
          {heading}
        </p>
        {!loading && !error ? (
          <p className="text-xs font-medium text-gray-400">{products.length} items</p>
        ) : null}
      </div>
      {loading ? <ProductGridSkeleton /> : null}
      {!loading && error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((value) => value + 1)} />
      ) : null}
      {!loading && !error && products.length === 0 ? (
        <EmptyState
          title="No matching products found"
          description="Try a different product or brand name."
        />
      ) : null}
      {!loading && !error && products.length > 0 ? <ProductGrid products={products} /> : null}
    </div>
  );
}
