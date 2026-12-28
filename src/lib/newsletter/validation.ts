export type NewsletterEmailValidation =
  | { valid: true; email: string }
  | { valid: false; code: "EMAIL_REQUIRED" | "INVALID_EMAIL" };

const localPartPattern =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
const domainLabelPattern =
  /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
const topLevelDomainPattern = /^(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/i;

export function validateNewsletterEmail(value: unknown): NewsletterEmailValidation {
  if (typeof value !== "string") {
    return { valid: false, code: "INVALID_EMAIL" };
  }
  if (value.trim() === "") {
    return { valid: false, code: "EMAIL_REQUIRED" };
  }

  const email = value.trim().toLowerCase();
  if (email.length > 254) {
    return { valid: false, code: "INVALID_EMAIL" };
  }

  const separator = email.lastIndexOf("@");
  if (separator < 1 || separator !== email.indexOf("@")) {
    return { valid: false, code: "INVALID_EMAIL" };
  }

  const localPart = email.slice(0, separator);
  const domain = email.slice(separator + 1);
  const labels = domain.split(".");

  if (
    localPart.length > 64 ||
    !localPartPattern.test(localPart) ||
    domain.length > 253 ||
    labels.length < 2 ||
    labels.some((label) => !domainLabelPattern.test(label)) ||
    !topLevelDomainPattern.test(labels.at(-1) ?? "")
  ) {
    return { valid: false, code: "INVALID_EMAIL" };
  }

  return { valid: true, email };
}
