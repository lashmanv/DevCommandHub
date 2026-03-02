"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-surface-950 text-surface-100 antialiased flex flex-col items-center justify-center p-4">
        <h1 className="text-xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-surface-400 text-center">A critical error occurred.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
