"use client";

import { useEffect, useState } from "react";
import { Radio } from "lucide-react";

export function ActivityFeed() {
  const [status, setStatus] = useState("Connecting to activity stream...");

  useEffect(() => {
    const source = new EventSource("/api/activity");

    source.addEventListener("connected", (event) => {
      const message = JSON.parse(
        (event as MessageEvent<string>).data,
      ) as { message: string };

      setStatus(message.message);
    });

    source.addEventListener("heartbeat", (event) => {
      const message = JSON.parse(
        (event as MessageEvent<string>).data,
      ) as { serverTime: string };

      setStatus(
        `Connected · Last heartbeat ${new Date(
          message.serverTime,
        ).toLocaleTimeString()}`,
      );
    });

    source.onerror = () => {
      setStatus("Connection interrupted. Reconnecting...");
    };

    return () => {
      source.close();
    };
  }, []);

  return (
    <aside
      aria-live="polite"
      className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-3.5 py-1.5 font-mono text-[11px] text-muted-foreground"
    >
      <Radio className="h-3.5 w-3.5 text-primary" />
      <span>{status}</span>
    </aside>
  );
}
