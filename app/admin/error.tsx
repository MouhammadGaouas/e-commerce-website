"use client";

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 rounded-2xl border border-white/[0.07] bg-[#141417] p-6 text-center">
      <h2 className="text-lg font-semibold text-white">Something went wrong</h2>
      <p className="max-w-md text-sm text-neutral-400">
        We hit an unexpected error while loading this page.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-400 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
