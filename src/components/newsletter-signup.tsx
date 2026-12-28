"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { ArrowRight, CheckCircle2, Info, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  clearPendingNewsletterEmail,
  consumePendingNewsletterEmail,
  getPendingNewsletterEmail,
  subscribeToPendingNewsletterEmail,
} from "@/lib/newsletter/pending-email";
import { validateNewsletterEmail } from "@/lib/newsletter/validation";

export type NewsletterCopy = {
  emailLabel: string;
  emailPlaceholder: string;
  subscribe: string;
  checking: string;
  submitting: string;
  consent: string;
  required: string;
  invalidEmail: string;
  consentRequired: string;
  success: string;
  alreadySubscribed: string;
  unavailableTitle: string;
  unavailable: string;
  rateLimited: string;
  error: string;
};

type Props = {
  copy: NewsletterCopy;
  className?: string;
};

type FormStatus =
  | "idle"
  | "EMAIL_REQUIRED"
  | "INVALID_EMAIL"
  | "CONSENT_REQUIRED"
  | "loading"
  | "success"
  | "already_subscribed"
  | "RATE_LIMITED"
  | "UNAVAILABLE"
  | "error";

type Availability = "checking" | "ready" | "unavailable";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAvailableResponse(value: unknown): boolean {
  return (
    isRecord(value) &&
    value.success === true &&
    isRecord(value.data) &&
    value.data.available === true
  );
}

function getErrorCode(value: unknown): string | null {
  if (!isRecord(value) || !isRecord(value.error)) return null;
  return typeof value.error.code === "string" ? value.error.code : null;
}

export function NewsletterSignup({ copy, className }: Props) {
  const [availability, setAvailability] = useState<Availability>("checking");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [email, setEmail] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const isSubmitting = useRef(false);
  const pendingEmail = useSyncExternalStore(
    subscribeToPendingNewsletterEmail,
    getPendingNewsletterEmail,
    () => "",
  );
  const emailValue = email ?? pendingEmail;

  useEffect(() => {
    if (pendingEmail) consumePendingNewsletterEmail();
  }, [pendingEmail]);

  useEffect(() => {
    let active = true;

    async function checkAvailability() {
      try {
        const response = await fetch("/api/newsletter", { cache: "no-store" });
        const payload: unknown = await response.json();
        if (!active) return;

        if (response.ok && isAvailableResponse(payload)) {
          setAvailability("ready");
        } else {
          setAvailability("unavailable");
          setStatus("UNAVAILABLE");
        }
      } catch {
        if (active) {
          setAvailability("unavailable");
          setStatus("UNAVAILABLE");
        }
      }
    }

    void checkAvailability();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting.current || availability !== "ready") return;

    const validation = validateNewsletterEmail(emailValue);
    if (!validation.valid) {
      setStatus(validation.code);
      return;
    }
    if (!consent) {
      setStatus("CONSENT_REQUIRED");
      return;
    }

    setEmail(validation.email);
    clearPendingNewsletterEmail();
    isSubmitting.current = true;
    setStatus("loading");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email: validation.email, consent: true }),
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        setStatus("error");
        return;
      }

      if (
        response.ok &&
        isRecord(payload) &&
        payload.success === true &&
        isRecord(payload.data)
      ) {
        if (payload.data.status === "already_subscribed") {
          setStatus("already_subscribed");
          return;
        }
        if (payload.data.status === "subscribed") {
          setStatus("success");
          return;
        }
      }

      const code = getErrorCode(payload);
      if (code === "UNAVAILABLE") {
        setAvailability("unavailable");
        setStatus("UNAVAILABLE");
      } else if (code === "RATE_LIMITED") {
        setStatus("RATE_LIMITED");
      } else if (code === "EMAIL_REQUIRED" || code === "INVALID_EMAIL") {
        setStatus(code);
      } else if (code === "CONSENT_REQUIRED") {
        setStatus("CONSENT_REQUIRED");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      isSubmitting.current = false;
    }
  }

  const message: Partial<Record<FormStatus, string>> = {
    EMAIL_REQUIRED: copy.required,
    INVALID_EMAIL: copy.invalidEmail,
    CONSENT_REQUIRED: copy.consentRequired,
    success: copy.success,
    already_subscribed: copy.alreadySubscribed,
    RATE_LIMITED: copy.rateLimited,
    UNAVAILABLE: copy.unavailable,
    error: copy.error,
  };
  const feedback = message[status];
  const isError =
    status === "EMAIL_REQUIRED" ||
    status === "INVALID_EMAIL" ||
    status === "CONSENT_REQUIRED" ||
    status === "RATE_LIMITED" ||
    status === "error";
  const isSuccess = status === "success" || status === "already_subscribed";
  const isEmailError =
    status === "EMAIL_REQUIRED" || status === "INVALID_EMAIL";
  const disabled = status === "loading";

  if (availability === "unavailable") {
    return (
      <section className={className} aria-label={copy.emailLabel}>
        <div
          role="status"
          className="rounded-2xl border border-border bg-muted/40 p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Info className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-base font-medium text-foreground">
                {copy.unavailableTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                {copy.unavailable}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (availability === "checking") {
    return (
      <section
        className={className}
        aria-label={copy.emailLabel}
        aria-busy="true"
      >
        <div
          role="status"
          className="flex min-h-28 items-center justify-center gap-3 rounded-2xl border border-border bg-muted/30 p-6 text-sm text-muted-foreground"
        >
          <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
          {copy.checking}
        </div>
      </section>
    );
  }

  return (
    <section className={className} aria-label={copy.emailLabel}>
      <form
        className="space-y-4"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={status === "loading"}
      >
        <label
          htmlFor="newsletter-subscribe-email"
          className="block text-xs font-medium text-foreground"
        >
          {copy.emailLabel}
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="newsletter-subscribe-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            required
            value={emailValue}
            placeholder={copy.emailPlaceholder}
            disabled={disabled}
            aria-invalid={isEmailError}
            aria-describedby={
              isEmailError ? "newsletter-subscribe-feedback" : undefined
            }
            onChange={(event) => {
              setEmail(event.target.value);
              clearPendingNewsletterEmail();
              if (status !== "loading") setStatus("idle");
            }}
            className="h-11 min-w-0 flex-1 rounded-full border border-input bg-card px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-60"
          />
          <Button
            type="submit"
            size="lg"
            disabled={disabled}
            className="h-11 gap-2 px-5"
          >
            {status === "loading" ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                {copy.submitting}
              </>
            ) : (
              <>
                {copy.subscribe}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
        </div>

        <label
          htmlFor="newsletter-subscribe-consent"
          className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-muted-foreground"
        >
          <input
            id="newsletter-subscribe-consent"
            name="consent"
            type="checkbox"
            required
            checked={consent}
            disabled={disabled}
            aria-invalid={status === "CONSENT_REQUIRED"}
            aria-describedby={
              status === "CONSENT_REQUIRED"
                ? "newsletter-subscribe-feedback"
                : undefined
            }
            onChange={(event) => {
              setConsent(event.target.checked);
              if (status === "CONSENT_REQUIRED") setStatus("idle");
            }}
            className="mt-1 h-3.5 w-3.5 shrink-0 rounded border-input accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed"
          />
          <span>{copy.consent}</span>
        </label>

        {feedback ? (
          <p
            id="newsletter-subscribe-feedback"
            role={status === "UNAVAILABLE" ? "status" : isError ? "alert" : "status"}
            className={`flex items-start gap-2 text-xs leading-5 ${
              isSuccess
                ? "text-primary"
                : status === "UNAVAILABLE"
                  ? "text-muted-foreground"
                  : "text-destructive"
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : null}
            <span>{feedback}</span>
          </p>
        ) : null}
      </form>
    </section>
  );
}
