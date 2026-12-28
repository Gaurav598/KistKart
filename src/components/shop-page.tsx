"use client";

import { MarketplaceSection } from "@/components/marketplace-section";
import { NearbyStoresSection } from "@/components/nearby-stores-section";
import { ShopTabs } from "@/components/shop-tabs";
import { TopBrandsSection } from "@/components/top-brands-section";
import type { ShopTab } from "@/lib/types";
import { useState } from "react";

export function ShopPage() {
  const [tab, setTab] = useState<ShopTab>("marketplace");

  return (
    <div className="relative pb-24">
      <section className="relative -mx-4 -mt-4 overflow-hidden bg-gradient-to-br from-[#2E0F6B] via-[#5B21C6] to-[#7C3AED] px-5 pt-5 pb-12 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#5EEAD4]/20 blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-16 left-6 h-40 w-40 rounded-full bg-[#C4B5FD]/20 blur-2xl"
        />
        <div className="relative z-[1]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.svg"
                alt="KistKart"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg shadow-sm ring-1 ring-white/25"
              />
              <span className="text-base font-bold tracking-tight">KistKart</span>
            </div>
            <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/90">
              0% Interest EMI
            </span>
          </div>
          <h1 className="mt-5 max-w-[14ch] text-[28px] font-bold leading-[1.08] tracking-[-0.03em]">
            Shop today,{" "}
            <span className="font-semibold italic text-[#E9D5FF]">Pay later</span> using Mutual
            funds.
          </h1>
          <p className="mt-2.5 max-w-[32ch] text-[12.5px] leading-relaxed text-white/80">
            No credit score required. No interest. Backed by your investments.
          </p>
        </div>
      </section>

      <div className="relative z-[2] -mt-7 flex flex-col gap-4 px-1">
        <ShopTabs value={tab} onChange={setTab} />
      </div>

      <div className="mt-3.5 px-1">
        {tab === "marketplace" ? <MarketplaceSection /> : null}
        {tab === "brands" ? <TopBrandsSection /> : null}
        {tab === "nearby" ? <NearbyStoresSection /> : null}
      </div>
    </div>
  );
}
