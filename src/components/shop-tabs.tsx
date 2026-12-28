"use client";

import type { ShopTab } from "@/lib/types";

const TABS: { id: ShopTab; label: string }[] = [
  { id: "brands", label: "Top Brands" },
  { id: "nearby", label: "Nearby Stores" },
  { id: "marketplace", label: "Marketplace" },
];

export function ShopTabs({
  value,
  onChange,
}: {
  value: ShopTab;
  onChange: (tab: ShopTab) => void;
}) {
  return (
    <div
      className="flex gap-1.5 rounded-full border border-[#ece5ff] bg-[#f5f0ff] p-1.5 shadow-[0_1px_3px_rgba(113,44,220,0.06)]"
      role="tablist"
      aria-label="Shop sections"
    >
      {TABS.map((tab) => {
        const selected = value === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={`relative min-w-0 flex-1 rounded-full px-1 py-[11px] text-center text-[11px] font-semibold tracking-[-0.005em] transition-all sm:text-sm ${
              selected
                ? "bg-white text-[#712CDC] shadow-[0_1px_3px_rgba(20,14,50,0.10),0_0_0_1px_rgba(113,44,220,0.08)]"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <span className="block leading-tight">{tab.label}</span>
            {selected ? (
              <span className="absolute bottom-1.5 left-1/2 h-[2.5px] w-[22px] -translate-x-1/2 rounded-full bg-[#712CDC]" />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
