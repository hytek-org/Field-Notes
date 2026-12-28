import {
  createNewsletterProvider,
  NewsletterProviderError,
  type NewsletterProvider,
} from "./provider.ts";
import { validateNewsletterEmail } from "./validation.ts";

type NewsletterApiErrorCode =
  | "INVALID_REQUEST"
  | "INVALID_EMAIL"
  | "EMAIL_REQUIRED"
  | "CONSENT_REQUIRED"
  | "ORIGIN_NOT_ALLOWED"
  | "UNAVAILABLE"
  | "RATE_LIMITED"
  | "PROVIDER_TIMEOUT"
  | "PROVIDER_ERROR"
  | "INTERNAL_ERROR";

type ProviderFactory = () => NewsletterProvider | null;

function jsonResponse(body: unknown, status: number, headers?: HeadersInit) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

function errorResponse(
  status: number,
  code: NewsletterApiErrorCode,
  message: string,
  headers?: HeadersInit,
) {
  return jsonResponse(
    { success: false, error: { code, message } },
    status,
    headers,
  );
}

function hasSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    const requestUrl = new URL(request.url);
    const forwardedHost = request.headers
      .get("x-forwarded-host")
      ?.split(",")[0]
      .trim();
    const host = forwardedHost || request.headers.get("host") || requestUrl.host;
    const forwardedProtocol = request.headers
      .get("x-forwarded-proto")
      ?.split(",")[0]
      .trim();
    const protocol = (forwardedProtocol || requestUrl.protocol).replace(/:$/, "");
    return new URL(origin).origin === new URL(`${protocol}://${host}`).origin;
  } catch {
    return false;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

type JsonBodyResult =
  | { valid: true; value: unknown }
  | { valid: false; tooLarge: boolean };

async function readJsonBody(request: Request): Promise<JsonBodyResult> {
  if (!request.body) return { valid: false, tooLarge: false };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 4096) {
      void reader.cancel();
      return { valid: false, tooLarge: true };
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return {
      valid: true,
      value: JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)),
    };
  } catch {
    return { valid: false, tooLarge: false };
  }
}

export function handleNewsletterAvailability(
  providerFactory: ProviderFactory = createNewsletterProvider,
): Response {
  try {
    const provider = providerFactory();
    if (provider) {
      return jsonResponse({ success: true, data: { available: true } }, 200);
    }
  } catch (error) {
    console.error("[newsletter] provider configuration check failed", {
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
  }

  return errorResponse(
    503,
    "UNAVAILABLE",
    "Newsletter sign-up is temporarily unavailable.",
  );
}

export async function handleNewsletterSubscription(
  request: Request,
  providerFactory: ProviderFactory = createNewsletterProvider,
): Promise<Response> {
  if (!hasSameOrigin(request)) {
    return errorResponse(
      403,
      "ORIGIN_NOT_ALLOWED",
      "This request is not allowed.",
    );
  }

  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return errorResponse(
      415,
      "INVALID_REQUEST",
      "A JSON request body is required.",
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  const contentLength =
    contentLengthHeader === null ? 0 : Number(contentLengthHeader);
  if (Number.isFinite(contentLength) && contentLength > 4096) {
    return errorResponse(413, "INVALID_REQUEST", "The request is too large.");
  }

  let parsedBody: JsonBodyResult;
  try {
    parsedBody = await readJsonBody(request);
  } catch {
    return errorResponse(400, "INVALID_REQUEST", "The request body is invalid.");
  }

  if (!parsedBody.valid) {
    return parsedBody.tooLarge
      ? errorResponse(413, "INVALID_REQUEST", "The request is too large.")
      : errorResponse(400, "INVALID_REQUEST", "The request body is invalid.");
  }

  const body = parsedBody.value;
  if (!isRecord(body)) {
    return errorResponse(400, "INVALID_REQUEST", "The request body is invalid.");
  }

  const validation = validateNewsletterEmail(body.email);
  if (!validation.valid) {
    const message =
      validation.code === "EMAIL_REQUIRED"
        ? "Enter your email address."
        : "Enter a valid email address.";
    return errorResponse(400, validation.code, message);
  }

  if (body.consent !== true) {
    return errorResponse(
      400,
      "CONSENT_REQUIRED",
      "Newsletter consent is required.",
    );
  }

  let provider: NewsletterProvider | null;
  try {
    provider = providerFactory();
  } catch (error) {
    console.error("[newsletter] provider configuration could not be loaded", {
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
    return errorResponse(
      503,
      "UNAVAILABLE",
      "Newsletter sign-up is temporarily unavailable.",
    );
  }

  if (!provider) {
    return errorResponse(
      503,
      "UNAVAILABLE",
      "Newsletter sign-up is temporarily unavailable.",
    );
  }

  try {
    const result = await provider.subscribe(
      validation.email,
      new Date().toISOString(),
    );
    const alreadySubscribed = result.status === "already_subscribed";
    return jsonResponse(
      {
        success: true,
        message: alreadySubscribed
          ? "This email address is already subscribed."
          : "You have successfully subscribed to the newsletter.",
        data: { status: result.status },
      },
      200,
    );
  } catch (error) {
    if (error instanceof NewsletterProviderError) {
      if (error.code === "RATE_LIMITED") {
        const headers = error.retryAfterSeconds !== undefined
          ? { "Retry-After": String(error.retryAfterSeconds) }
          : undefined;
        return errorResponse(
          429,
          "RATE_LIMITED",
          "Too many attempts. Please wait before trying again.",
          headers,
        );
      }
      if (error.code === "TIMEOUT") {
        console.error("[newsletter] provider request timed out");
        return errorResponse(
          504,
          "PROVIDER_TIMEOUT",
          "The newsletter service did not respond in time.",
        );
      }
      if (error.code === "AUTHENTICATION") {
        console.error("[newsletter] provider authentication failed");
        return errorResponse(
          503,
          "UNAVAILABLE",
          "Newsletter sign-up is temporarily unavailable.",
        );
      }
      console.error("[newsletter] provider request failed", {
        code: error.code,
      });
      return errorResponse(
        502,
        "PROVIDER_ERROR",
        "The newsletter service could not complete the request.",
      );
    }

    console.error("[newsletter] unexpected subscription failure", {
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
    return errorResponse(
      500,
      "INTERNAL_ERROR",
      "We could not complete your subscription.",
    );
  }
}
