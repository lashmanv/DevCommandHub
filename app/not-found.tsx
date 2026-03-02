import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-12 text-center">
      <h1 className="text-4xl font-bold text-surface-100 sm:text-5xl">404</h1>
      <p className="mt-2 text-lg text-surface-400">Page not found.</p>
      <p className="mt-1 text-sm text-surface-500">
        The page you’re looking for doesn’t exist or was moved.
      </p>
      <Link
        href="/"
        className="mt-8 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-surface-900 transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
