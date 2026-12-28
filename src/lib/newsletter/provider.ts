export type NewsletterSubscriptionResult = {
  status: "subscribed" | "already_subscribed";
};

export interface NewsletterProvider {
  subscribe(
    email: string,
    consentedAt: string,
  ): Promise<NewsletterSubscriptionResult>;
}

export class NewsletterConfigurationError extends Error {
  constructor() {
    super("Newsletter provider configuration is invalid.");
    this.name = "NewsletterConfigurationError";
  }
}

export type NewsletterProviderErrorCode =
  | "RATE_LIMITED"
  | "TIMEOUT"
  | "AUTHENTICATION"
  | "NETWORK"
  | "PROVIDER_FAILURE";

export class NewsletterProviderError extends Error {
  readonly code: NewsletterProviderErrorCode;
  readonly retryAfterSeconds?: number;

  constructor(
    code: NewsletterProviderErrorCode,
    retryAfterSeconds?: number,
  ) {
    super("Newsletter provider request failed.");
    this.name = "NewsletterProviderError";
    this.code = code;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export class RestNewsletterProvider implements NewsletterProvider {
  private readonly endpoint: string;
  private readonly apiKey?: string;
  private readonly fetcher: typeof fetch;

  constructor(
    endpoint: string,
    apiKey?: string,
    fetcher: typeof fetch = fetch,
  ) {
    this.endpoint = endpoint;
    this.apiKey = apiKey;
    this.fetcher = fetcher;
  }

  async subscribe(
    email: string,
    consentedAt: string,
  ): Promise<NewsletterSubscriptionResult> {
    let response: Response;
    try {
      response = await this.fetcher(this.endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          ...(this.apiKey
            ? { Authorization: `Bearer ${this.apiKey}` }
            : {}),
        },
        body: JSON.stringify({ email, consent: true, consentedAt }),
        cache: "no-store",
        signal: AbortSignal.timeout(8_000),
      });
    } catch (error) {
      if (error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name)) {
        throw new NewsletterProviderError("TIMEOUT");
      }
      throw new NewsletterProviderError("NETWORK");
    }

    if (response.status === 409) {
      return { status: "already_subscribed" };
    }
    if (response.status === 429) {
      const retryAfter = response.headers.get("retry-after");
      const retryAfterSeconds =
        retryAfter && /^\d{1,5}$/.test(retryAfter)
          ? Number(retryAfter)
          : undefined;
      throw new NewsletterProviderError("RATE_LIMITED", retryAfterSeconds);
    }
    if (response.status === 401 || response.status === 403) {
      throw new NewsletterProviderError("AUTHENTICATION");
    }
    if (!response.ok) {
      throw new NewsletterProviderError("PROVIDER_FAILURE");
    }

    return { status: "subscribed" };
  }
}

export function createNewsletterProvider(
  env: Readonly<Record<string, string | undefined>> = process.env,
): NewsletterProvider | null {
  const endpoint = env.NEWSLETTER_API_URL?.trim();
  const apiKey = env.NEWSLETTER_API_KEY?.trim() || undefined;

  if (!endpoint) {
    if (apiKey) {
      throw new NewsletterConfigurationError();
    }
    return null;
  }

  let parsedEndpoint: URL;
  try {
    parsedEndpoint = new URL(endpoint);
  } catch {
    throw new NewsletterConfigurationError();
  }

  if (
    !["https:", "http:"].includes(parsedEndpoint.protocol) ||
    parsedEndpoint.username ||
    parsedEndpoint.password ||
    parsedEndpoint.hash ||
    (env.NODE_ENV === "production" && parsedEndpoint.protocol !== "https:")
  ) {
    throw new NewsletterConfigurationError();
  }

  return new RestNewsletterProvider(parsedEndpoint.toString(), apiKey);
}
