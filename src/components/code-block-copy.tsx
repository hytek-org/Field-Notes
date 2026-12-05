"use client";

import * as React from "react";
import { AlertCircle, Check, Copy } from "lucide-react";

type CopyStatus = "idle" | "copied" | "error";

export function CodeBlockCopy({
  code,
  label = "code",
}: {
  code: string;
  label?: string;
}) {
  const [status, setStatus] = React.useState<CopyStatus>("idle");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (status !== "idle") return;

    if (
      typeof navigator === "undefined" ||
      !navigator.clipboard ||
      typeof navigator.clipboard.writeText !== "function"
    ) {
      setStatus("error");
      timerRef.current = setTimeout(() => setStatus("idle"), 2200);
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    timerRef.current = setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <div className="flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        disabled={status !== "idle"}
        aria-label={
          status === "copied"
            ? `Copied ${label} to clipboard`
            : status === "error"
              ? `Failed to copy ${label}`
              : `Copy ${label} to clipboard`
        }
        className="inline-flex h-7 min-w-[84px] items-center justify-center gap-1.5 rounded-full border border-border/70 bg-background px-3 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-90"
      >
        {status === "copied" ? (
          <>
            <Check className="h-3 w-3 text-primary" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : status === "error" ? (
          <>
            <AlertCircle
              className="h-3 w-3 text-destructive"
              aria-hidden="true"
            />
            <span>Failed</span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? "Code copied to clipboard."
          : status === "error"
            ? "Unable to copy code to clipboard."
            : ""}
      </span>
    </div>
  );
}
