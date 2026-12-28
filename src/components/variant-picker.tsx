import { formatInr } from "@/lib/format";
import type { ProductVariant } from "@/lib/types";

export function VariantPicker({
  variants,
  value,
  onChange,
}: {
  variants: ProductVariant[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold text-gray-900">Choose a variant</p>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => {
          const selected = variant.id === value;
          return (
            <button
              key={variant.id}
              type="button"
              disabled={!variant.inStock}
              onClick={() => onChange(variant.id)}
              className={`rounded-full border px-3 py-2 text-left text-[12px] font-medium transition-all ${
                selected
                  ? "border-[#712CDC] bg-[#f5f0ff] text-[#712CDC]"
                  : "border-gray-200 bg-white text-gray-700"
              } ${!variant.inStock ? "cursor-not-allowed opacity-40" : ""}`}
            >
              <span className="block">{variant.name}</span>
              <span className="block text-[11px] opacity-80">
                {variant.inStock ? formatInr(variant.price) : "Out of stock"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
