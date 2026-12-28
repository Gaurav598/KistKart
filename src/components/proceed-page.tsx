"use client";

import { ErrorState } from "@/components/error-state";
import { ProductDetailSkeleton } from "@/components/loading-skeleton";
import { PaymentCheckout } from "@/components/payment-checkout";
import { fetchProduct, submitCheckout } from "@/lib/api";
import { formatInr } from "@/lib/format";
import type { CheckoutResult, ProductDetail } from "@/lib/types";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type LoadState = {
  key: string;
  product: ProductDetail | null;
  loading: boolean;
  error: string | null;
};

export function ProceedPage({
  productId,
  variantId,
  planId,
}: {
  productId: string;
  variantId: string;
  planId: string;
}) {
  const [reloadKey, setReloadKey] = useState(0);
  const requestKey = `${productId}::${reloadKey}`;
  const [state, setState] = useState<LoadState>({
    key: requestKey,
    product: null,
    loading: true,
    error: null,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckoutResult | null>(null);

  if (state.key !== requestKey) {
    setState({
      key: requestKey,
      product: null,
      loading: true,
      error: null,
    });
  }

  useEffect(() => {
    let cancelled = false;

    fetchProduct(productId)
      .then(({ product: nextProduct }) => {
        if (cancelled) return;
        setState({
          key: requestKey,
          product: nextProduct,
          loading: false,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setState({
          key: requestKey,
          product: null,
          loading: false,
          error: err instanceof Error ? err.message : "Unable to load checkout.",
        });
      });

    return () => {
      cancelled = true;
    };
  }, [productId, reloadKey, requestKey]);

  const { product, loading, error } = state;
  const variant = product?.variants.find((item) => item.id === variantId);
  const selectedPlan = product?.emiPlans.find((item) => item.id === planId);
  const plan =
    product && variant && selectedPlan
      ? {
          ...selectedPlan,
          monthlyEmi: Math.round(variant.price / selectedPlan.tenureMonths),
        }
      : null;

  async function confirm() {
    if (!product || !variant || !plan) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const { checkout } = await submitCheckout({
        productId: product.id,
        variantId: variant.id,
        planId: plan.id,
      });
      setResult(checkout);
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : "Could not proceed with this plan.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <ProductDetailSkeleton />;

  if (result) {
    return (
      <PaymentCheckout
        orderId={result.orderId}
        productName={result.product.name}
        variantName={result.variant.name}
        amount={result.totalAmount}
        monthlyEmi={result.plan.monthlyEmi}
        tenureMonths={result.plan.tenureMonths}
      />
    );
  }

  if (error && !product) {
    return <ErrorState message={error} onRetry={() => setReloadKey((value) => value + 1)} />;
  }

  if (!product || !variant || !plan) {
    return (
      <ErrorState
        message="This plan or variant is no longer available."
        onRetry={() => setReloadKey((value) => value + 1)}
      />
    );
  }

  return (
    <div className="space-y-4 pb-8">
      <div className="flex items-center gap-2">
        <Link
          href={`/shop/${product.id}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700"
          aria-label="Back to product"
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <p className="text-sm font-semibold text-gray-900">Confirm EMI plan</p>
      </div>

      <div className="rounded-[20px] border border-zinc-200 bg-white p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
          {product.brand}
        </p>
        <h1 className="mt-1 text-lg font-semibold text-gray-900">{product.name}</h1>
        <p className="text-[13px] text-gray-500">{variant.name}</p>
        <p className="mt-3 text-xl font-semibold text-gray-900">{formatInr(variant.price)}</p>
      </div>

      <div className="rounded-[20px] border border-[#ece5ff] bg-[#f5f0ff] p-4">
        <p className="text-sm font-semibold text-[#712CDC]">{plan.label} · 0% interest</p>
        <p className="mt-1 text-[22px] font-semibold tracking-[-0.02em] text-gray-900">
          {formatInr(plan.monthlyEmi)}
          <span className="text-sm font-medium text-gray-500"> / month</span>
        </p>
        <ul className="mt-3 space-y-1.5 text-[13px] text-gray-600">
          <li>Total payable {formatInr(variant.price)} · no extra interest</li>
          <li>Zero down payment · zero foreclosure charges</li>
          <li>Backed by pledged mutual funds, not your CIBIL</li>
        </ul>
      </div>

      {submitError ? <p className="text-sm text-red-600">{submitError}</p> : null}

      <button
        type="button"
        onClick={confirm}
        disabled={submitting}
        className="w-full rounded-full bg-[#712CDC] py-3 text-sm font-semibold text-white hover:bg-[#5b24b5] disabled:bg-[#b79ae8]"
      >
        {submitting ? "Confirming plan..." : "Proceed with this plan"}
      </button>
      <p className="text-center text-[12px] leading-relaxed text-gray-400">
        Next: pay the first EMI securely, then complete eligibility and mutual-fund pledge.
      </p>
    </div>
  );
}
