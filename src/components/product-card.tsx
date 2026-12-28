import { ProductImage } from "@/components/product-image";
import { formatInr } from "@/lib/format";
import type { ProductSummary } from "@/lib/types";
import Link from "next/link";

export function ProductCard({ product }: { product: ProductSummary }) {
  return (
    <Link
      href={`/shop/${product.id}`}
      className="flex flex-col overflow-hidden rounded-[18px] border border-zinc-200 bg-white shadow-[0_2px_6px_rgba(20,14,50,0.04)] transition-transform active:scale-[0.99]"
    >
      <div className="relative aspect-[4/3] bg-[#f6f4fb]">
        <ProductImage
          src={product.image}
          alt={product.name}
          sizes="(max-width: 500px) 50vw, 220px"
        />
        {product.badge ? (
          <span className="absolute left-2 top-2 rounded-full bg-[#712CDC] px-2 py-0.5 text-[10px] font-semibold text-white">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1 px-3 py-3">
        <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
          {product.brand}
        </p>
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-gray-900">
          {product.name}
        </h3>
        <p className="mt-auto pt-2 text-sm font-semibold text-gray-900">
          {formatInr(product.startingPrice)}
        </p>
        <p className="text-[12px] font-medium text-[#712CDC]">
          {formatInr(product.startingEmi)}/mo · 0% interest
        </p>
      </div>
    </Link>
  );
}
