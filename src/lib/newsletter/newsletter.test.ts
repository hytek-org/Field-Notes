import assert from "node:assert/strict";
import test from "node:test";
import {
  handleNewsletterAvailability,
  handleNewsletterSubscription,
} from "./handler.ts";
import {
  createNewsletterProvider,
  NewsletterProviderError,
  RestNewsletterProvider,
  type NewsletterProvider,
} from "./provider.ts";
import { validateNewsletterEmail } from "./validation.ts";

test("validates and normalizes newsletter email addresses", () => {
  assert.deepEqual(validateNewsletterEmail("  Reader@Example.com  "), {
    valid: true,
    email: "reader@example.com",
  });
  assert.deepEqual(validateNewsletterEmail("  "), {
    valid: false,
    code: "EMAIL_REQUIRED",
  });

  for (const email of ["reader", "reader@localhost", "a..b@example.com", "x@y.1"]) {
    assert.deepEqual(validateNewsletterEmail(email), {
      valid: false,
      code: "INVALID_EMAIL",
    });
  }
  assert.deepEqual(validateNewsletterEmail(42), {
    valid: false,
    code: "INVALID_EMAIL",
  });
});

test("provider factory is unavailable without an endpoint and rejects insecure production URLs", () => {
  assert.equal(createNewsletterProvider({}), null);
  assert.throws(
    () =>
      createNewsletterProvider({
        NEWSLETTER_API_URL: "http://newsletter.example/subscribe",
        NODE_ENV: "production",
      }),
    { name: "NewsletterConfigurationError" },
  );
});

test("REST provider sends normalized subscription data and maps duplicate responses", async () => {
  const requests: Array<{ url: string; init: RequestInit }> = [];
  const provider = new RestNewsletterProvider(
    "https://newsletter.example/subscribe",
    "server-secret",
    async (input, init) => {
      requests.push({ url: String(input), init: init ?? {} });
      return new Response(null, { status: 409 });
    },
  );

  assert.deepEqual(
    await provider.subscribe("reader@example.com", "2026-12-28T13:00:00.000Z"),
    {
      status: "already_subscribed",
    },
  );
  assert.equal(requests[0].url, "https://newsletter.example/subscribe");
  assert.equal(
    new Headers(requests[0].init.headers).get("authorization"),
    "Bearer server-secret",
  );
  assert.equal(
    requests[0].init.body,
    '{"email":"reader@example.com","consent":true,"consentedAt":"2026-12-28T13:00:00.000Z"}',
  );
});

test("REST provider maps provider rate limits without exposing provider payloads", async () => {
  const provider = new RestNewsletterProvider(
    "https://newsletter.example/subscribe",
    undefined,
    async () =>
      new Response("private provider details", {
        status: 429,
        headers: { "Retry-After": "30" },
      }),
  );

  await assert.rejects(
    provider.subscribe("reader@example.com", "2026-12-28T13:00:00.000Z"),
    (error: unknown) => {
      assert.ok(error instanceof NewsletterProviderError);
      assert.equal(error.code, "RATE_LIMITED");
      assert.equal(error.retryAfterSeconds, 30);
      return true;
    },
  );
});

test("API rejects invalid emails and missing consent before contacting a provider", async () => {
  let providerCalled = false;
  const factory = (): NewsletterProvider => ({
    async subscribe() {
      providerCalled = true;
      return { status: "subscribed" };
    },
  });

  for (const [body, expectedCode] of [
    [{ email: "", consent: true }, "EMAIL_REQUIRED"],
    [{ email: "not-an-email", consent: true }, "INVALID_EMAIL"],
    [{ email: "reader@example.com", consent: false }, "CONSENT_REQUIRED"],
  ] as const) {
    const response = await handleNewsletterSubscription(
      new Request("https://field-notes.test/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
      factory,
    );
    const payload = await response.json();
    assert.equal(response.status, 400);
    assert.equal(payload.error.code, expectedCode);
  }

  assert.equal(providerCalled, false);
});

test("API returns success and duplicate subscription responses", async () => {
  for (const [status, expectedStatus] of [
    ["subscribed", "subscribed"],
    ["already_subscribed", "already_subscribed"],
  ] as const) {
    const response = await handleNewsletterSubscription(
      new Request("https://field-notes.test/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "Reader@Example.com", consent: true }),
      }),
      () => ({
        async subscribe(email) {
          assert.equal(email, "reader@example.com");
          return { status };
        },
      }),
    );
    const payload = await response.json();
    assert.equal(response.status, 200);
    assert.equal(payload.success, true);
    assert.equal(payload.data.status, expectedStatus);
  }
});

test("API protects browser requests from cross-origin submissions", async () => {
  const response = await handleNewsletterSubscription(
    new Request("https://field-notes.test/api/newsletter", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://another-site.test",
      },
      body: JSON.stringify({ email: "reader@example.com", consent: true }),
    }),
    () => null,
  );

  assert.equal(response.status, 403);
  assert.equal((await response.json()).error.code, "ORIGIN_NOT_ALLOWED");
});

test("API accepts the same origin reported by a trusted reverse proxy", async () => {
  const response = await handleNewsletterSubscription(
    new Request("http://localhost:3000/api/newsletter", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://field-notes.test",
        "X-Forwarded-Host": "field-notes.test",
        "X-Forwarded-Proto": "https",
      },
      body: JSON.stringify({ email: "reader@example.com", consent: true }),
    }),
    () => ({
      async subscribe() {
        return { status: "subscribed" };
      },
    }),
  );

  assert.equal(response.status, 200);
});

test("API rejects oversized bodies and maps provider failures safely", async () => {
  const oversized = await handleNewsletterSubscription(
    new Request("https://field-notes.test/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "x".repeat(4097),
    }),
    () => null,
  );
  assert.equal(oversized.status, 413);

  const timedOut = await handleNewsletterSubscription(
    new Request("https://field-notes.test/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "reader@example.com", consent: true }),
    }),
    () => ({
      async subscribe() {
        throw new NewsletterProviderError("TIMEOUT");
      },
    }),
  );
  assert.equal(timedOut.status, 504);
  assert.equal(
    (await timedOut.json()).error.message,
    "The newsletter service did not respond in time.",
  );

  const limited = await handleNewsletterSubscription(
    new Request("https://field-notes.test/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "reader@example.com", consent: true }),
    }),
    () => ({
      async subscribe() {
        throw new NewsletterProviderError("RATE_LIMITED", 30);
      },
    }),
  );
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get("retry-after"), "30");
});

test("availability endpoint communicates missing configuration", async () => {
  const unavailable = handleNewsletterAvailability(() => null);
  assert.equal(unavailable.status, 503);
  assert.equal((await unavailable.json()).error.code, "UNAVAILABLE");

  const available = handleNewsletterAvailability(() => ({
    async subscribe() {
      return { status: "subscribed" };
    },
  }));
  assert.equal(available.status, 200);
  assert.deepEqual(await available.json(), {
    success: true,
    data: { available: true },
  });
});
