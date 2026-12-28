import { getPlansForPrice, getProduct } from "@/data/marketplace";
import { NextResponse } from "next/server";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  await wait(380);

  const product = getProduct(id);
  if (!product) {
    return NextResponse.json(
      {
        error: "NOT_FOUND",
        message: "This product is no longer available in the marketplace.",
      },
      { status: 404 },
    );
  }

  return NextResponse.json({
    product: {
      ...product,
      emiPlans: getPlansForPrice(product.startingPrice),
    },
  });
}
