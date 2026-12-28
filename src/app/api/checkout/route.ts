import { getPlansForPrice, getProduct } from "@/data/marketplace";
import { addMonths } from "@/lib/format";
import { NextResponse } from "next/server";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(request: Request) {
  await wait(500);

  let body: { productId?: string; variantId?: string; planId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "INVALID_JSON", message: "Could not read checkout details." },
      { status: 400 },
    );
  }

  const product = body.productId ? getProduct(body.productId) : null;
  if (!product) {
    return NextResponse.json(
      { error: "NOT_FOUND", message: "Selected product was not found." },
      { status: 404 },
    );
  }

  const variant = product.variants.find((item) => item.id === body.variantId);
  if (!variant || !variant.inStock) {
    return NextResponse.json(
      {
        error: "VARIANT_UNAVAILABLE",
        message: "That variant is out of stock. Please pick another one.",
      },
      { status: 409 },
    );
  }

  const plan = getPlansForPrice(variant.price).find((item) => item.id === body.planId);
  if (!plan) {
    return NextResponse.json(
      { error: "PLAN_INVALID", message: "Please select a valid EMI plan to continue." },
      { status: 400 },
    );
  }

  return NextResponse.json({
    checkout: {
      orderId: `KST-${Date.now().toString(36).toUpperCase()}`,
      product,
      variant,
      plan,
      totalAmount: variant.price,
      firstEmiDate: addMonths(new Date(), 1).toISOString(),
    },
  });
}
