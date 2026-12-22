import { siteConfig } from "../config/site.ts";

export type DemoEditorIdentity = {
  id: string;
  name: string;
  role: "editor";
};

export function getDemoEditorUser(
  enabled: string | undefined,
  nodeEnv: string | undefined,
): DemoEditorIdentity | null {
  if (nodeEnv === "production" || enabled !== "true") {
    return null;
  }

  return {
    id: "demo-editor",
    name: `${siteConfig.name} Demo Editor`,
    role: "editor",
  };
}
