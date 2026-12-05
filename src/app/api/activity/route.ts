export async function GET() {
  const encoder = new TextEncoder();
  let heartbeatTimer: ReturnType<typeof setInterval> | undefined;

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const send = (eventName: string, payload: unknown) => {
        const event = [
          `event: ${eventName}`,
          `data: ${JSON.stringify(payload)}`,
          "",
          "",
        ].join("\n");

        controller.enqueue(encoder.encode(event));
      };

      send("connected", {
        message: "Field Notes activity stream connected.",
      });

      heartbeatTimer = setInterval(() => {
        send("heartbeat", {
          serverTime: new Date().toISOString(),
        });
      }, 15000);
    },

    cancel() {
      if (heartbeatTimer) {
        clearInterval(heartbeatTimer);
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
