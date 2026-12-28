"use client";

import { EmptyState } from "@/components/empty-state";
import { SearchBar } from "@/components/search-bar";
import { filterStores } from "@/data/brands-stores";
import { MapPin, Star } from "lucide-react";
import { useMemo, useState } from "react";

export function NearbyStoresSection() {
  const [query, setQuery] = useState("");
  const stores = useMemo(() => filterStores(query), [query]);

  return (
    <div className="flex flex-col gap-3">
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search nearby stores..."
        label="Search nearby stores"
      />
      <div className="flex items-center justify-between gap-3">
        <p className="text-[20px] font-semibold leading-[1.2] tracking-[-0.018em] text-gray-900">
          Nearby Stores
        </p>
        <p className="text-xs font-medium text-gray-400">{stores.length} nearby</p>
      </div>

      {stores.length === 0 ? (
        <EmptyState
          title="No matching stores found"
          description="Try a different store or brand name."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {stores.map((store) => (
            <article
              key={store.id}
              className="rounded-[18px] border border-zinc-200 bg-white p-4 shadow-[0_2px_6px_rgba(20,14,50,0.04)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{store.name}</h3>
                  <p className="mt-1 flex items-start gap-1 text-[12px] leading-snug text-gray-500">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#712CDC]" />
                    {store.address}
                  </p>
                </div>
                <span className="rounded-full bg-[#f5f0ff] px-2 py-1 text-[11px] font-semibold text-[#712CDC]">
                  {store.distanceKm.toFixed(1)} km
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {store.categories.map((category) => (
                  <span
                    key={category}
                    className="rounded-full border border-zinc-200 px-2 py-0.5 text-[10px] font-medium text-gray-500"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between text-[12px] text-gray-500">
                <span className="inline-flex items-center gap-1 font-medium">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {store.rating.toFixed(1)} · Open till {store.openUntil}
                </span>
                {store.emiAvailable ? (
                  <span className="font-semibold text-[#712CDC]">0% EMI</span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
