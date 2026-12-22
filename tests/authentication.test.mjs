import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { getDemoEditorUser } from "../src/lib/demo-session.ts";
import { isEditor } from "../src/lib/authorization.ts";

test("demo authentication is opt-in and disabled in production", () => {
  assert.equal(getDemoEditorUser(undefined, "development"), null);
  assert.equal(getDemoEditorUser("false", "development"), null);

  const demoEditor = getDemoEditorUser("true", "development");
  assert.equal(demoEditor?.id, "demo-editor");
  assert.equal(demoEditor?.role, "editor");
  assert.equal(getDemoEditorUser("true", "production"), null);
});

test("authorization accepts only editor users", () => {
  assert.equal(isEditor(null), false);
  assert.equal(isEditor({ id: "reader-1", name: "Reader", role: "reader" }), false);
  assert.equal(isEditor({ id: "editor-1", name: "Editor", role: "editor" }), true);
});

test("all editorial Server Actions and autosave retain authorization checks", async () => {
  const actions = await readFile(
    new URL("../src/app/[lang]/(studio)/studio/actions.ts", import.meta.url),
    "utf8",
  );
  const actionNames = [
    "createStudioPostAction",
    "updateStudioPostAction",
    "togglePostStatusAction",
    "deletePostAction",
  ];

  for (const actionName of actionNames) {
    const start = actions.indexOf(`export async function ${actionName}`);
    assert.notEqual(start, -1, `${actionName} should remain exported`);
    const nextAction = actions.indexOf("\nexport async function ", start + 1);
    const body = actions.slice(start, nextAction === -1 ? undefined : nextAction);
    assert.match(body, /await requireEditor\(lang\)/, `${actionName} must require an editor`);
  }

  const autosave = await readFile(
    new URL("../src/app/api/studio/posts/[id]/autosave/route.ts", import.meta.url),
    "utf8",
  );
  assert.match(autosave, /isEditor\(user\)/);
});
