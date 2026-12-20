import "server-only";

export type CurrentUser = {
  id: string;
  name: string;
  role: "reader" | "editor";
};

export async function getCurrentUser(): Promise<CurrentUser> {
  return {
    id: "editorial-team",
    name: "Field Notes Editorial",
    role: "editor",
  };
}
