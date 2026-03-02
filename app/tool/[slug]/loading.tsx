export default function ToolLoading() {
  return (
    <div className="p-4 sm:p-6 max-w-4xl">
      <div className="h-5 w-48 animate-pulse rounded bg-surface-700" />
      <div className="mt-6 space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl bg-surface-800/50" />
        ))}
      </div>
    </div>
  );
}
