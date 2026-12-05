export default function BlogLoading() {
  return (
    <section
      className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-8"
      aria-live="polite"
    >
      <div className="h-8 w-48 animate-pulse rounded-2xl bg-muted" />
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-80 animate-pulse rounded-3xl border border-border/60 bg-muted/40"
          />
        ))}
      </div>
    </section>
  );
}
