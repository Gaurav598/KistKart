"use client";

import { EmiPlanList } from "@/components/emi-plan-list";
import { ErrorState } from "@/components/error-state";
import { ProductDetailSkeleton } from "@/components/loading-skeleton";
import { ProductImage } from "@/components/product-image";
import { VariantPicker } from "@/components/variant-picker";
import { fetchProduct } from "@/lib/api";
import { formatInr } from "@/lib/format";
import type { EmiPlan, ProductDetail as ProductDetailType } from "@/lib/types";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

function plansForPrice(basePlans: EmiPlan[], price: number) {
  return basePlans.map((plan) => ({
    ...plan,
    monthlyEmi: Math.round(price / plan.tenureMonths),
  }));
}

type DetailState = {
  key: string;
  product: ProductDetailType | null;
  loading: boolean;
  error: string | null;
  variantId: string;
  planId: string;
};

export function ProductDetail({ productId }: { productId: string }) {
  const router = useRouter();
  const [reloadKey, setReloadKey] = useState(0);
  const requestKey = `${productId}::${reloadKey}`;
  const [state, setState] = useState<DetailState>({
    key: requestKey,
    product: null,
    loading: true,
    error: null,
    variantId: "",
    planId: "",
  });

  if (state.key !== requestKey) {
    setState({
      key: requestKey,
      product: null,
      loading: true,
      error: null,
      variantId: "",
      planId: "",
    });
  }

  useEffect(() => {
    let cancelled = false;

    fetchProduct(productId)
      .then(({ product: nextProduct }) => {
        if (cancelled) return;
        const firstAvailable =
          nextProduct.variants.find((variant) => variant.inStock)?.id ??
          nextProduct.variants[0]?.id;
        const recommended =
          nextProduct.emiPlans.find((plan) => plan.recommended)?.id ??
          nextProduct.emiPlans[0]?.id;
        setState({
          key: requestKey,
          product: nextProduct,
          loading: false,
          error: null,
          variantId: firstAvailable ?? "",
          planId: recommended ?? "",
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setState({
          key: requestKey,
          product: null,
          loading: false,
          error: err instanceof Error ? err.message : "Unable to load this product.",
          variantId: "",
          planId: "",
        });
      });

    return () => {
      cancelled = true;
    };
  }, [productId, reloadKey, requestKey]);

  const { product, loading, error, variantId, planId } = state;
  const variant = product?.variants.find((item) => item.id === variantId);
  const plans = useMemo(
    () => (product && variant ? plansForPrice(product.emiPlans, variant.price) : []),
    [product, variant],
  );
  const plan = plans.find((item) => item.id === planId);

  function proceed() {
    if (!product || !variant || !plan) return;
    const params = new URLSearchParams({
      variant: variant.id,
      plan: plan.id,
    });
    router.push(`/shop/${product.id}/proceed?${params.toString()}`);
  }

  if (loading) return <ProductDetailSkeleton />;
  if (error || !product) {
    return (
      <ErrorState
        message={error ?? "This product is unavailable."}
        onRetry={() => setReloadKey((value) => value + 1)}
      />
    );
  }

  return (
    <div className="relative pb-28">
      <div className="mb-3 flex items-center gap-2">
        <Link
          href="/shop"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700"
          aria-label="Back to marketplace"
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <p className="text-sm font-semibold text-gray-900">Marketplace</p>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#f6f4fb]">
        <ProductImage
          src={product.image}
          alt={product.name}
          priority
          sizes="(max-width: 500px) 100vw, 500px"
        />
      </div>

      <div className="mt-4 space-y-1">
        <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
          {product.brand}
        </p>
        <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-gray-900">
          {product.name}
        </h1>
        <p className="text-lg font-semibold text-gray-900">
          {formatInr(variant?.price ?? product.startingPrice)}
          {variant?.mrp ? (
            <span className="ml-2 text-sm font-medium text-gray-400 line-through">
              {formatInr(variant.mrp)}
            </span>
          ) : null}
        </p>
        <p className="text-[13px] font-medium text-[#712CDC]">
          Shop today, pay later using mutual funds
        </p>
      </div>

      <p className="mt-3 text-[13.5px] leading-relaxed text-gray-600">{product.description}</p>

      <ul className="mt-3 space-y-1.5">
        {product.highlights.map((item) => (
          <li key={item} className="flex gap-2 text-[13px] text-gray-700">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#712CDC]" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-5 space-y-5">
        <VariantPicker
          variants={product.variants}
          value={variantId}
          onChange={(id) => setState((current) => ({ ...current, variantId: id }))}
        />
        <EmiPlanList
          plans={plans}
          value={planId}
          onChange={(id) => setState((current) => ({ ...current, planId: id }))}
        />
      </div>

      <div className="fixed inset-x-0 bottom-[76px] z-40 px-3">
        <div className="mx-auto flex max-w-[500px] items-center gap-3 rounded-[22px] border border-white/50 bg-white/95 px-4 py-3 shadow-[0_8px_28px_rgba(20,14,50,0.12)] backdrop-blur">
          <div className="min-w-0">
            <p className="text-[11px] text-gray-500">
              {plan ? `${plan.label} · 0% interest` : "Select a plan"}
            </p>
            <p className="truncate text-sm font-semibold text-gray-900">
              {plan ? `${formatInr(plan.monthlyEmi)}/mo` : "—"}
            </p>
          </div>
          <button
            type="button"
            disabled={!variant?.inStock || !plan}
            onClick={proceed}
            className="ml-auto rounded-full bg-[#712CDC] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5b24b5] disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            Proceed with this plan
          </button>
        </div>
      </div>
    </div>
  );
}
