const STORAGE_KEY = "field-notes-newsletter-email";
const CHANGE_EVENT = "field-notes-newsletter-email-change";
let pendingEmailInMemory: string | null = null;

export function getPendingNewsletterEmail(): string {
  if (typeof window === "undefined") return "";
  if (pendingEmailInMemory !== null) return pendingEmailInMemory;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function subscribeToPendingNewsletterEmail(
  onChange: () => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

export function setPendingNewsletterEmail(email: string): boolean {
  pendingEmailInMemory = email;
  let stored = true;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, email);
  } catch {
    stored = false;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return stored;
}

export function consumePendingNewsletterEmail(): void {
  if (pendingEmailInMemory === null) return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
}

export function clearPendingNewsletterEmail(): void {
  pendingEmailInMemory = null;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
