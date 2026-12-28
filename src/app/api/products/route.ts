import { listProducts } from "@/data/marketplace";
import { NextResponse } from "next/server";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? undefined;
  const category = searchParams.get("category") ?? undefined;

  await wait(420);

  return NextResponse.json({
    products: listProducts(query, category),
  });
}
