"use client";

import { EmptyState } from "@/components/empty-state";
import { SearchBar } from "@/components/search-bar";
import { filterBrands } from "@/data/brands-stores";
import { Star } from "lucide-react";
import { useMemo, useState } from "react";

export function TopBrandsSection() {
  const [query, setQuery] = useState("");
  const brands = useMemo(() => filterBrands(query), [query]);

  return (
    <div className="flex flex-col gap-3">
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search online stores..."
        label="Search top brands"
      />
      <div className="flex items-center justify-between gap-3">
        <p className="text-[20px] font-semibold leading-[1.2] tracking-[-0.018em] text-gray-900">
          Top Brands
        </p>
        <p className="text-xs font-medium text-gray-400">{brands.length} brands</p>
      </div>

      {brands.length === 0 ? (
        <EmptyState
          title="No matching stores found"
          description="Try a different store or brand name."
        />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {brands.map((brand) => (
            <article
              key={brand.id}
              className="rounded-[18px] border border-zinc-200 bg-white p-3.5 shadow-[0_2px_6px_rgba(20,14,50,0.04)]"
            >
              <div
                className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold text-white"
                style={{ backgroundColor: brand.logoColor }}
              >
                {brand.name.slice(0, 2).toUpperCase()}
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{brand.name}</h3>
              <p className="mt-0.5 text-[11px] text-gray-400">{brand.category}</p>
              <p className="mt-2 text-[12px] leading-snug text-gray-600">{brand.tagline}</p>
              <p className="mt-2 text-[11px] font-medium text-[#712CDC]">{brand.offers}</p>
              <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-gray-500">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {brand.rating.toFixed(1)}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
