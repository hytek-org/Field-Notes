const STORAGE_KEY = "field-notes-newsletter-email";
const CHANGE_EVENT = "field-notes-newsletter-email-change";

export function getPendingNewsletterEmail(): string {
  if (typeof window === "undefined") return "";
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
  try {
    window.sessionStorage.setItem(STORAGE_KEY, email);
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return true;
}

export function clearPendingNewsletterEmail(): void {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
