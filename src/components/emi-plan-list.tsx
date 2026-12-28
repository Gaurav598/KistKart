import { formatInr } from "@/lib/format";
import type { EmiPlan } from "@/lib/types";

export function EmiPlanList({
  plans,
  value,
  onChange,
}: {
  plans: EmiPlan[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-end justify-between">
        <p className="text-sm font-semibold text-gray-900">Select EMI plan</p>
        <p className="text-[11px] font-medium text-[#712CDC]">0% interest · no hidden fees</p>
      </div>
      <div className="flex flex-col gap-2">
        {plans.map((plan) => {
          const selected = plan.id === value;
          return (
            <button
              key={plan.id}
              type="button"
              onClick={() => onChange(plan.id)}
              className={`flex items-center justify-between rounded-[16px] border px-4 py-3 text-left transition-all ${
                selected
                  ? "border-[#712CDC] bg-[#f5f0ff] shadow-[0_1px_3px_rgba(113,44,220,0.10)]"
                  : "border-zinc-200 bg-white"
              }`}
            >
              <div>
                <p className="text-sm font-semibold text-gray-900">{plan.label}</p>
                <p className="text-[12px] text-gray-500">
                  {plan.interestRate}% interest · ₹{plan.processingFee} processing fee
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">{formatInr(plan.monthlyEmi)}/mo</p>
                {plan.recommended ? (
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#712CDC]">
                    Popular
                  </p>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
