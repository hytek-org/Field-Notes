"use client";

type BlogErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function BlogError({ error, reset }: BlogErrorProps) {
  return (
    <section
      className="mx-auto max-w-2xl px-4 py-20 sm:px-6 lg:px-8"
      role="alert"
    >
      <div className="border-l-2 border-destructive pl-6">
        <h1 className="font-display text-2xl font-medium text-foreground">
          The journal could not be loaded.
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Please try again.
        </p>
        {error.digest && (
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            Reference: {error.digest}
          </p>
        )}
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium text-background transition-opacity hover:opacity-90"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
