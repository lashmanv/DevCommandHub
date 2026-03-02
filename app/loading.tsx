export default function Loading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center p-8" aria-live="polite" aria-busy="true">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-surface-600 border-t-accent" role="status" aria-label="Loading" />
    </div>
  );
}
