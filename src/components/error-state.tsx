export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center rounded-[20px] border border-red-100 bg-white px-6 py-9 text-center">
      <p className="text-sm font-semibold text-gray-900">Couldn’t load this right now</p>
      <p className="mt-1.5 max-w-[34ch] text-[13px] text-gray-500">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-full bg-[#712CDC] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5b24b5]"
        >
          Try again
        </button>
      ) : null}
    </div>
  );
}
