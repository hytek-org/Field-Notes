"use client";

import * as React from "react";
import type { TiptapDoc } from "@/types/post";
import type { AutosaveState } from "@/components/editor/editor-save-status";

type AutosavePayload = {
  title?: string;
  subtitle?: string;
  excerpt?: string;
  doc?: TiptapDoc;
  hiTitle?: string;
  hiSubtitle?: string;
  hiExcerpt?: string;
  hiDoc?: TiptapDoc;
};

export function useEditorAutosave({
  postId,
  initialUpdatedAt,
  enabled = true,
  debounceMs = 1500,
}: {
  postId?: string;
  initialUpdatedAt?: string;
  enabled?: boolean;
  debounceMs?: number;
}) {
  const [state, setState] = React.useState<AutosaveState>({ status: "idle" });
  const updatedAtRef = React.useRef<string | undefined>(initialUpdatedAt);
  const inFlightRef = React.useRef(false);
  const queuedPayloadRef = React.useRef<AutosavePayload | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPayloadRef = React.useRef<AutosavePayload | null>(null);

  const performSaveRef = React.useRef<
    (payload: AutosavePayload) => Promise<void>
  >(async () => {});

  const performSave = async (payload: AutosavePayload) => {
    if (!postId || !enabled) return;

    if (inFlightRef.current) {
      queuedPayloadRef.current = payload;
      return;
    }

    inFlightRef.current = true;
    lastPayloadRef.current = payload;
    setState({ status: "saving" });

    try {
      const res = await fetch(`/api/studio/posts/${postId}/autosave`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          expectedUpdatedAt: updatedAtRef.current,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        updatedAt?: string;
        error?: string;
      };

      if (res.status === 409) {
        setState({
          status: "error",
          message: "Newer version exists on server",
        });
      } else if (!res.ok || !data.updatedAt) {
        setState({
          status: "error",
          message: data.error || "Autosave failed",
        });
      } else {
        updatedAtRef.current = data.updatedAt;
        setState({ status: "saved", savedAt: data.updatedAt });
      }
    } catch {
      setState({ status: "error", message: "Network error during save" });
    } finally {
      inFlightRef.current = false;
      const queued = queuedPayloadRef.current;
      if (queued) {
        queuedPayloadRef.current = null;
        void performSaveRef.current(queued);
      }
    }
  };

  React.useEffect(() => {
    performSaveRef.current = performSave;
  });

  const scheduleSave = React.useCallback(
    (payload: AutosavePayload) => {
      if (!postId || !enabled) return;
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        void performSaveRef.current(payload);
      }, debounceMs);
    },
    [postId, enabled, debounceMs],
  );

  const retry = React.useCallback(() => {
    if (lastPayloadRef.current) {
      void performSaveRef.current(lastPayloadRef.current);
    }
  }, []);

  React.useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (inFlightRef.current) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return { state, scheduleSave, retry };
}
