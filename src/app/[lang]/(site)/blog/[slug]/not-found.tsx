import Link from "next/link";

export default function ArticleNotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
        404 / Not Found
      </span>
      <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        Article not found
      </h1>
      <p className="mt-3 text-base text-muted-foreground">
        This article may have been removed or is not published.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
      >
        Return to the journal
      </Link>
    </section>
  );
}
