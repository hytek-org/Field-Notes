import assert from "node:assert/strict";
import test from "node:test";
import {
  clearPendingNewsletterEmail,
  consumePendingNewsletterEmail,
  getPendingNewsletterEmail,
  setPendingNewsletterEmail,
} from "./pending-email.ts";

test("consumes the session handoff while keeping the email available to the page", () => {
  const values = new Map<string, string>();
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");

  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      sessionStorage: {
        getItem: (key: string) => values.get(key) ?? null,
        setItem: (key: string, value: string) => values.set(key, value),
        removeItem: (key: string) => values.delete(key),
      },
      dispatchEvent: () => true,
    },
  });

  try {
    assert.equal(setPendingNewsletterEmail("reader@example.com"), true);
    assert.equal(getPendingNewsletterEmail(), "reader@example.com");

    consumePendingNewsletterEmail();

    assert.equal(values.has("field-notes-newsletter-email"), false);
    assert.equal(getPendingNewsletterEmail(), "reader@example.com");

    clearPendingNewsletterEmail();
    assert.equal(getPendingNewsletterEmail(), "");
  } finally {
    if (previousWindow) {
      Object.defineProperty(globalThis, "window", previousWindow);
    } else {
      Reflect.deleteProperty(globalThis, "window");
    }
  }
});
