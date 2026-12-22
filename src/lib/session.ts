import "server-only";
import { getDemoEditorUser } from "./demo-session.ts";

export type CurrentUser = {
  id: string;
  name: string;
  role: "reader" | "editor";
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  return getDemoEditorUser(process.env.DEMO_EDITOR, process.env.NODE_ENV);
}
