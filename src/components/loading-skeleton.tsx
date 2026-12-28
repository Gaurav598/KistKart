export function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-[18px] border border-zinc-100 bg-white"
        >
          <div className="aspect-[4/3] bg-gray-100" />
          <div className="space-y-2 px-3 py-3">
            <div className="h-3 w-12 rounded bg-gray-100" />
            <div className="h-4 w-24 rounded bg-gray-100" />
            <div className="h-4 w-16 rounded bg-gray-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="aspect-[4/3] rounded-[20px] bg-gray-100" />
      <div className="h-4 w-20 rounded bg-gray-100" />
      <div className="h-7 w-48 rounded bg-gray-100" />
      <div className="h-5 w-28 rounded bg-gray-100" />
      <div className="flex gap-2">
        <div className="h-10 flex-1 rounded-full bg-gray-100" />
        <div className="h-10 flex-1 rounded-full bg-gray-100" />
      </div>
      <div className="space-y-2">
        <div className="h-[72px] rounded-[16px] bg-gray-100" />
        <div className="h-[72px] rounded-[16px] bg-gray-100" />
      </div>
    </div>
  );
}
