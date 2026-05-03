export default function ProductSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card animate-pulse">
      <div className="aspect-square w-full bg-muted" />
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="h-4 w-20 rounded bg-muted" />
          <div className="h-4 w-10 rounded bg-muted" />
        </div>
        <div className="mb-2 h-5 w-full rounded bg-muted" />
        <div className="mb-4 h-5 w-2/3 rounded bg-muted" />
        <div className="mt-auto flex items-center justify-between">
          <div className="h-6 w-16 rounded bg-muted" />
          <div className="h-8 w-24 rounded-full bg-muted" />
        </div>
      </div>
    </div>
  );
}
