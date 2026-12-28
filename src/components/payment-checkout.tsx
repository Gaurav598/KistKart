"use client";

import { formatInr } from "@/lib/format";
import { Check, CreditCard, Lock, ShieldCheck, Smartphone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type PaymentStep = "methods" | "processing" | "success";

type PaymentProps = {
  orderId: string;
  productName: string;
  variantName: string;
  amount: number;
  monthlyEmi: number;
  tenureMonths: number;
};

const METHODS = [
  { id: "upi", label: "UPI", hint: "GPay · PhonePe · Paytm", icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", hint: "Visa · Mastercard · RuPay", icon: CreditCard },
  { id: "netbanking", label: "Net Banking", hint: "All major banks", icon: ShieldCheck },
] as const;

export function PaymentCheckout({
  orderId,
  productName,
  variantName,
  amount,
  monthlyEmi,
  tenureMonths,
}: PaymentProps) {
  const [step, setStep] = useState<PaymentStep>("methods");
  const [method, setMethod] = useState<(typeof METHODS)[number]["id"]>("upi");
  const [upiId, setUpiId] = useState("gaurav@upi");

  useEffect(() => {
    if (step !== "processing") return;
    const timer = window.setTimeout(() => setStep("success"), 1800);
    return () => window.clearTimeout(timer);
  }, [step]);

  if (step === "processing") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-5 h-14 w-14 animate-spin rounded-full border-[3px] border-[#ece5ff] border-t-[#712CDC]" />
        <h1 className="text-lg font-semibold text-gray-900">Processing payment</h1>
        <p className="mt-2 max-w-[30ch] text-[13px] text-gray-500">
          Securely confirming your first installment with the payment partner…
        </p>
        <p className="mt-4 text-[12px] font-medium text-gray-400">Order {orderId}</p>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="flex flex-col items-center px-2 py-8 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Check className="h-8 w-8" strokeWidth={2.5} />
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-600">
          Payment successful
        </p>
        <h1 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-gray-900">
          You&apos;re all set
        </h1>
        <p className="mt-2 max-w-[34ch] text-[13.5px] leading-relaxed text-gray-500">
          First EMI of {formatInr(monthlyEmi)} is confirmed. Your mutual fund pledge and remaining
          schedule will show under EMI Dues.
        </p>

        <div className="mt-6 w-full rounded-[20px] border border-zinc-200 bg-white p-4 text-left">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
              Transaction
            </p>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
              COMPLETED
            </span>
          </div>
          <p className="mt-2 text-sm font-semibold text-gray-900">{productName}</p>
          <p className="text-[13px] text-gray-500">{variantName}</p>
          <div className="mt-4 space-y-2 border-t border-zinc-100 pt-3 text-[13px]">
            <div className="flex justify-between">
              <span className="text-gray-500">Paid now</span>
              <span className="font-semibold text-gray-900">{formatInr(monthlyEmi)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Remaining</span>
              <span className="font-semibold text-gray-900">
                {tenureMonths - 1} × {formatInr(monthlyEmi)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Order ID</span>
              <span className="font-medium text-gray-700">{orderId}</span>
            </div>
          </div>
        </div>

        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-full bg-[#712CDC] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5b24b5]"
        >
          Back to Shop
        </Link>
        <Link href="/emi-dues" className="mt-3 text-sm font-medium text-[#712CDC]">
          View EMI schedule
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-8">
      <div className="rounded-[20px] border border-zinc-200 bg-gradient-to-b from-[#f8f5ff] to-white p-4">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#712CDC]">
          <Lock className="h-3.5 w-3.5" />
          Secure checkout
        </div>
        <p className="mt-2 text-[13px] text-gray-500">Pay first EMI to activate your plan</p>
        <p className="mt-1 text-[28px] font-semibold tracking-[-0.03em] text-gray-900">
          {formatInr(monthlyEmi)}
        </p>
        <p className="text-[12px] text-gray-500">
          of {formatInr(amount)} · {tenureMonths} months · 0% interest
        </p>
        <p className="mt-3 text-sm font-semibold text-gray-900">{productName}</p>
        <p className="text-[12px] text-gray-500">{variantName}</p>
      </div>

      <div className="rounded-[20px] border border-zinc-200 bg-white p-4">
        <p className="text-sm font-semibold text-gray-900">Choose payment method</p>
        <div className="mt-3 space-y-2">
          {METHODS.map((item) => {
            const Icon = item.icon;
            const selected = method === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMethod(item.id)}
                className={`flex w-full items-center gap-3 rounded-[14px] border px-3 py-3 text-left transition-all ${
                  selected
                    ? "border-[#712CDC] bg-[#f5f0ff]"
                    : "border-zinc-200 bg-white hover:border-zinc-300"
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    selected ? "bg-white text-[#712CDC]" : "bg-zinc-50 text-gray-500"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-gray-900">{item.label}</span>
                  <span className="block text-[12px] text-gray-500">{item.hint}</span>
                </span>
                <span
                  className={`h-4 w-4 rounded-full border-2 ${
                    selected ? "border-[#712CDC] bg-[#712CDC]" : "border-zinc-300"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {method === "upi" ? (
          <label className="mt-4 block">
            <span className="text-[12px] font-medium text-gray-500">UPI ID</span>
            <input
              value={upiId}
              onChange={(event) => setUpiId(event.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-zinc-200 px-3 text-sm outline-none focus:border-[#712CDC]"
              placeholder="name@upi"
            />
          </label>
        ) : null}

        {method === "card" ? (
          <div className="mt-4 space-y-3">
            <input
              className="h-11 w-full rounded-xl border border-zinc-200 px-3 text-sm outline-none focus:border-[#712CDC]"
              placeholder="Card number"
              defaultValue="4111 1111 1111 1111"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                className="h-11 rounded-xl border border-zinc-200 px-3 text-sm outline-none focus:border-[#712CDC]"
                placeholder="MM/YY"
                defaultValue="12/28"
              />
              <input
                className="h-11 rounded-xl border border-zinc-200 px-3 text-sm outline-none focus:border-[#712CDC]"
                placeholder="CVV"
                defaultValue="123"
              />
            </div>
          </div>
        ) : null}
      </div>

      <button
        type="button"
        onClick={() => setStep("processing")}
        className="w-full rounded-full bg-[#712CDC] py-3 text-sm font-semibold text-white hover:bg-[#5b24b5]"
      >
        Pay {formatInr(monthlyEmi)} securely
      </button>
      <p className="text-center text-[11px] leading-relaxed text-gray-400">
        Demo payment UI inspired by Indian PG checkout flows. No real charge is made.
      </p>
    </div>
  );
}
