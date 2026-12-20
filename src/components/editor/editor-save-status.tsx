"use client";

import { AlertCircle, CheckCircle2, Loader2, RefreshCw } from "lucide-react";

export type AutosaveState =
  | { status: "idle" }
  | { status: "saving" }
  | { status: "saved"; savedAt: string }
  | { status: "error"; message: string };

export function EditorSaveStatus({
  state,
  onRetry,
}: {
  state: AutosaveState;
  onRetry?: () => void;
}) {
  if (state.status === "saving") {
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground"
      >
        <Loader2 className="h-3 w-3 animate-spin" />
        <span>Saving...</span>
      </span>
    );
  }

  if (state.status === "saved") {
    const time = new Date(state.savedAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    return (
      <span
        role="status"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground"
      >
        <CheckCircle2 className="h-3 w-3 text-primary" />
        <span>Saved {time}</span>
      </span>
    );
  }

  if (state.status === "error") {
    return (
      <span
        role="alert"
        className="inline-flex items-center gap-2 font-mono text-[11px] text-destructive"
      >
        <AlertCircle className="h-3 w-3" />
        <span>{state.message}</span>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1 rounded-full border border-destructive/40 px-2 py-0.5 text-[10px] hover:bg-destructive/10"
          >
            <RefreshCw className="h-2.5 w-2.5" />
            <span>Retry</span>
          </button>
        )}
      </span>
    );
  }

  return (
    <span className="font-mono text-[11px] text-muted-foreground">
      Autosave ready
    </span>
  );
}
