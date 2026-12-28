import { ProceedPage } from "@/components/proceed-page";

export default async function ProductProceedPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ variant?: string; plan?: string }>;
}) {
  const { id } = await params;
  const { variant = "", plan = "" } = await searchParams;
  return <ProceedPage productId={id} variantId={variant} planId={plan} />;
}
