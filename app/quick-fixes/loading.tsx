export default function QuickFixesLoading() {
  return (
    <div className="p-4 sm:p-6 max-w-4xl w-full min-w-0">
      <div className="h-4 w-32 animate-pulse rounded bg-surface-700" />
      <div className="mt-6 space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-20 animate-pulse rounded-xl bg-surface-800/50" />
        ))}
      </div>
    </div>
  );
}
