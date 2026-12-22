import type { CurrentUser } from "./session";

export function isEditor(user: CurrentUser | null): user is CurrentUser & {
  role: "editor";
} {
  return user?.role === "editor";
}
