"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-12 text-center">
      <h1 className="text-xl font-bold text-surface-100 sm:text-2xl">Something went wrong</h1>
      <p className="mt-2 text-surface-400">An error occurred. Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-surface-900 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
