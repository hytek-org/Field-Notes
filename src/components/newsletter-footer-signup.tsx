"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getLocale } from "@/lib/i18n";
import { setPendingNewsletterEmail } from "@/lib/newsletter/pending-email";
import { validateNewsletterEmail } from "@/lib/newsletter/validation";

type Props = {
  label: string;
  emailLabel: string;
  placeholder: string;
  subscribe: string;
  requiredMessage: string;
  invalidMessage: string;
  unavailableMessage: string;
  className?: string;
};

function isAvailableResponse(value: unknown): boolean {
  if (!isRecord(value)) {
    return false;
  }
  return value.success === true && isRecord(value.data) && value.data.available === true;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function NewsletterFooterSignup({
  label,
  emailLabel,
  placeholder,
  subscribe,
  requiredMessage,
  invalidMessage,
  unavailableMessage,
  className,
}: Props) {
  const params = useParams<{ lang?: string }>();
  const router = useRouter();
  const lang = getLocale(params?.lang);
  const [email, setEmail] = useState("");
  const [validationMessage, setValidationMessage] = useState("");
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkAvailability() {
      try {
        const response = await fetch("/api/newsletter", { cache: "no-store" });
        const payload: unknown = await response.json();
        if (active) setUnavailable(!response.ok || !isAvailableResponse(payload));
      } catch {
        if (active) setUnavailable(true);
      }
    }

    void checkAvailability();
    return () => {
      active = false;
    };
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateNewsletterEmail(email);
    if (!validation.valid) {
      setValidationMessage(
        validation.code === "EMAIL_REQUIRED" ? requiredMessage : invalidMessage,
      );
      return;
    }

    setPendingNewsletterEmail(validation.email);
    router.push(`/${lang}/subscribe`);
  }

  return (
    <section className={className} aria-label={label}>
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
        {label}
      </p>
      <form
        className="mt-3 flex max-w-md items-stretch gap-2"
        onSubmit={handleSubmit}
        noValidate
      >
        <label className="sr-only" htmlFor={`footer-newsletter-email-${lang}`}>
          {emailLabel}
        </label>
        <input
          id={`footer-newsletter-email-${lang}`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          maxLength={254}
          required
          value={email}
          placeholder={placeholder}
          aria-invalid={Boolean(validationMessage)}
          aria-describedby={
            validationMessage
              ? `footer-newsletter-feedback-${lang}`
              : unavailable
                ? `footer-newsletter-info-${lang}`
                : undefined
          }
          onChange={(event) => {
            setEmail(event.target.value);
            setValidationMessage("");
          }}
          className="h-11 min-w-0 flex-1 rounded-full border border-input bg-card px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
        />
        <Button
          type="submit"
          size="lg"
          aria-label={subscribe}
          className="h-11 gap-2 px-4 dark:border-primary/30 dark:bg-primary/15 dark:text-primary dark:hover:bg-primary/25"
        >
          <span className="hidden sm:inline">{subscribe}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>

      {validationMessage ? (
        <p
          id={`footer-newsletter-feedback-${lang}`}
          role="alert"
          className="mt-2 text-xs text-destructive"
        >
          {validationMessage}
        </p>
      ) : unavailable ? (
        <p
          id={`footer-newsletter-info-${lang}`}
          role="status"
          className="mt-2 text-xs leading-5 text-muted-foreground"
        >
          {unavailableMessage}
        </p>
      ) : null}
    </section>
  );
}
