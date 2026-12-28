# Newsletter integration

The bilingual footer has a compact email field and checkmark button. It validates the address, temporarily carries it in browser session storage, and opens the localized `/[lang]/subscribe` page without putting the address in the URL. The dedicated page explains the signup, collects explicit consent, and submits to the API. When no endpoint is configured, both views show a quiet informational note rather than presenting setup status as a user error. The server sends subscriptions to a configurable REST endpoint. No Mailchimp, Brevo, Kit, Resend, or other vendor account is bundled or implied.

## Architecture

- `src/components/newsletter-footer-signup.tsx` renders the compact footer field and directs visitors to the subscribe page.
- `src/app/[lang]/(site)/subscribe/page.tsx` is the bilingual detailed signup page.
- `src/components/newsletter-signup.tsx` renders the consent form and its loading, unavailable, validation, success, duplicate, rate-limit, and error states.
- `src/lib/i18n.ts` contains the English and Hindi newsletter copy.
- `src/lib/newsletter/validation.ts` normalizes and validates email addresses on both client and server.
- `src/app/api/newsletter/route.ts` exposes the availability check and subscription endpoint.
- `src/lib/newsletter/handler.ts` validates requests, enforces browser same-origin checks, and maps provider results to stable API responses.
- `src/lib/newsletter/provider.ts` contains the provider interface, configuration, and generic REST adapter.

Request flow:

1. The footer validates the visitor's email, stores it briefly in session storage, and opens `/{lang}/subscribe`.
2. The dedicated page reads and clears the pending email from session storage, then checks `GET /api/newsletter`; missing configuration is shown as muted information.
3. The visitor reviews the newsletter details and explicitly checks the consent box.
4. The page normalizes and validates the email, then sends it and the consent flag to `POST /api/newsletter`.
5. The server validates the body again and sends the normalized email, consent flag, and server-side consent timestamp to the configured endpoint.
6. Provider HTTP responses are mapped to stable success, duplicate, rate-limit, timeout, and error responses. Secrets and provider response bodies are not returned to the browser or logged.

The API currently supports the generic REST contract below. Add a provider-specific adapter when a vendor requires a different payload, authentication scheme, or duplicate-detection response; keep the footer component unchanged.

## Configure the REST endpoint

Set these server-only variables in `.env.local` or your hosting provider's secret settings:

| Variable | Required | Description |
| --- | --- | --- |
| `NEWSLETTER_API_URL` | Yes to enable signup | HTTPS URL that accepts the REST contract below. It may use HTTP in local development only. |
| `NEWSLETTER_API_KEY` | No | Optional Bearer token sent only to `NEWSLETTER_API_URL`. |

Example:

```dotenv
NEWSLETTER_API_URL=https://newsletter.example/api/subscribers
NEWSLETTER_API_KEY=replace-with-a-private-token
```

Restart the development server after changing environment variables. Without `NEWSLETTER_API_URL`, availability returns `503` and the footer and subscribe page show a localized informational state. A key without an endpoint, malformed URL, or non-HTTPS production URL is treated as invalid configuration.

## REST provider contract

The configured service must accept:

```http
POST /api/subscribers
Content-Type: application/json
Authorization: Bearer <NEWSLETTER_API_KEY>
```

The authorization header is omitted when no key is configured. The request body is:

```json
{
  "email": "reader@example.com",
  "consent": true,
  "consentedAt": "2026-12-28T13:00:00.000Z"
}
```

- `consent` is set by the server only after validating the visitor's explicit checkbox. `consentedAt` is the server timestamp; store it with the subscription record when your provider supports consent metadata.
- Return any `2xx` status when the subscription is accepted.
- Return `409 Conflict` when that address is already subscribed.
- Return `429 Too Many Requests` to indicate rate limiting. A numeric `Retry-After` header is passed back to the caller.
- Return `401` or `403` for provider credential failures; the app reports the integration as unavailable without exposing provider details.
- Other non-`2xx` responses become a generic provider error. Response bodies are deliberately not forwarded or logged.

The adapter uses an eight-second timeout. Configure double opt-in in the mailing-list provider when available; the checkbox requires explicit opt-in and its accepted flag and server timestamp are forwarded to the endpoint for retention. This does not replace confirmation emails, privacy notices, or your legal review.

## API reference

### `GET /api/newsletter`

Checks server-side configuration without contacting the external service.

Configured:

```json
{ "success": true, "data": { "available": true } }
```

Unconfigured or invalid configuration: HTTP `503` with an `UNAVAILABLE` error.

### `POST /api/newsletter`

Request:

```json
{ "email": "Reader@Example.com", "consent": true }
```

The email is trimmed, lowercased, and checked for a single `@`, valid ASCII local-part and domain labels, a public-style domain suffix (internationalized domains may use punycode), and the 254-character email limit. Consent must be exactly `true`.

Subscribed:

```json
{
  "success": true,
  "message": "You have successfully subscribed to the newsletter.",
  "data": { "status": "subscribed" }
}
```

Already subscribed returns HTTP `200` with `data.status` set to `already_subscribed`; the subscribe page presents a distinct message.

Errors use this shape:

```json
{
  "success": false,
  "error": { "code": "INVALID_EMAIL", "message": "Enter a valid email address." }
}
```

| Status | Error code | Meaning |
| --- | --- | --- |
| `400` | `EMAIL_REQUIRED`, `INVALID_EMAIL`, `CONSENT_REQUIRED`, `INVALID_REQUEST` | Invalid or incomplete request |
| `403` | `ORIGIN_NOT_ALLOWED` | Browser request has a different `Origin` |
| `413` | `INVALID_REQUEST` | Request body exceeds 4 KiB |
| `415` | `INVALID_REQUEST` | Request is not JSON |
| `429` | `RATE_LIMITED` | Provider rate limit; may include `Retry-After` |
| `502` | `PROVIDER_ERROR` | Provider/network failure |
| `503` | `UNAVAILABLE` | Missing/invalid configuration or provider authentication failure |
| `504` | `PROVIDER_TIMEOUT` | Provider did not respond within eight seconds |
| `500` | `INTERNAL_ERROR` | Unexpected server failure |

All responses disable caching. Browser requests with an `Origin` header must match the request origin, using the trusted forwarded host/protocol when behind a reverse proxy; origin-less server-to-server callers are allowed. Configure the ingress to replace untrusted forwarded headers. The endpoint does not enable cross-origin browser access.

## Add a vendor-specific provider

The provider interface is `NewsletterProvider` in `src/lib/newsletter/provider.ts`:

```ts
export interface NewsletterProvider {
  subscribe(email: string, consentedAt: string): Promise<{
    status: "subscribed" | "already_subscribed";
  }>;
}
```

Create a server-only adapter that implements this method and maps vendor outcomes to the contract. For example:

```ts
import {
  NewsletterProviderError,
  type NewsletterProvider,
} from "@/lib/newsletter/provider";

export class ExampleVendorProvider implements NewsletterProvider {
  constructor(
    private readonly apiKey: string,
    private readonly listId: string,
  ) {}

  async subscribe(email: string, consentedAt: string) {
    const response = await fetch("https://vendor.example/v1/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        list_id: this.listId,
        email,
        consent: true,
        consentedAt,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });

    if (response.status === 409) {
      return { status: "already_subscribed" as const };
    }
    if (response.status === 429) {
      throw new NewsletterProviderError("RATE_LIMITED");
    }
    if (!response.ok) {
      throw new NewsletterProviderError("PROVIDER_FAILURE");
    }
    return { status: "subscribed" as const };
  }
}
```

Wire the adapter into `createNewsletterProvider()` and read credentials only from server environment variables. Preserve the normalized-email, duplicate, timeout, and safe-error behavior. Add adapter tests using mocked `fetch`; do not require live vendor credentials in the standard test suite.

The custom REST adapter is the only integration implemented in this repository. The example above is an implementation pattern, not a working vendor integration. Mailchimp, Brevo, Kit, Resend, and EmailOctopus need provider-specific adapters and are not enabled by these settings. This starter does not provide an unsubscribe endpoint; configure and document an unsubscribe mechanism with your chosen provider before sending campaigns.

## Rate limiting, spam, and privacy

- The browser prevents concurrent submissions, the REST adapter times out, and provider `429` responses are returned as `429`.
- This starter does not include a distributed inbound rate limiter. Configure rate limiting at your hosting platform, reverse proxy, or API gateway before public production use. A process-local counter is not sufficient for multi-instance or serverless deployments.
- Add a provider-supported double opt-in flow and bot protection (such as a verified challenge or trusted edge protection) for the threat model of your deployment. Do not silently subscribe addresses without consent.
- Same-origin checks protect browser submissions. Keep CORS disabled unless a deliberate cross-origin integration is needed; server-to-server integrations may call the route without an `Origin` header.
- Keep provider credentials out of `NEXT_PUBLIC_*` variables. Logs intentionally exclude submitted email addresses, API keys, and provider response bodies.

## Troubleshooting

- **Signup shows the setup note:** set `NEWSLETTER_API_URL`, ensure it is valid, use HTTPS in production, and restart/redeploy.
- **Provider returns 401/403:** verify `NEWSLETTER_API_KEY` and the provider's expected Bearer authentication. The UI intentionally shows a generic unavailable message.
- **Provider returns 409:** the address is already subscribed; the subscribe page reports this without treating it as a failure.
- **Provider returns 429:** honor `Retry-After` and review provider and gateway rate limits.
- **Provider times out:** check endpoint reachability and provider health; requests are limited to eight seconds.
- **Email is rejected:** the value is trimmed and lowercased, and must have a valid address structure and domain suffix.
- **Custom API has a different contract:** add a provider adapter and map its response codes; do not change the footer UI or weaken server validation.

Run the local checks with `npm test`, `npm run lint`, and `npm run typecheck`. Tests use fake providers and do not need newsletter credentials.
