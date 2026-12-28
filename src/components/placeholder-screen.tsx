export function PlaceholderScreen({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-1 flex-col pt-6">
      <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-gray-900">{title}</h1>
      <p className="mt-2 max-w-[36ch] text-[13.5px] leading-relaxed text-gray-500">
        {description}
      </p>
      <div className="mt-8 rounded-[20px] border border-zinc-200 bg-white px-5 py-8 text-center text-[13px] text-gray-400">
        Demo placeholder screen — navigation shell only.
      </div>
    </div>
  );
}
