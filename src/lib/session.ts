import "server-only";

export type CurrentUser = {
  id: string;
  name: string;
  role: "reader" | "editor";
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  // Local teaching switch: enabled in development unless explicitly set to "false".
  if (
    process.env.NODE_ENV === "development" &&
    process.env.DEMO_EDITOR !== "false"
  ) {
    return {
      id: "local-editor",
      name: "Local Editor",
      role: "editor",
    };
  }

  return null;
}
