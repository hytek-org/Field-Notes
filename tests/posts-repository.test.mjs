import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  createJsonPostRepository,
} from "../src/lib/posts-json-repository.ts";
import { PersistentStorageRequiredError } from "../src/lib/posts-repository-contract.ts";
import { hasPostSaveConflict } from "../src/lib/post-conflict.ts";

async function withRepository(run) {
  const directory = await mkdtemp(path.join(os.tmpdir(), "field-notes-posts-"));
  const file = path.join(directory, "posts.json");

  try {
    await writeFile(file, "[]\n", "utf8");
    await run(createJsonPostRepository(file), file);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

test("JSON repository supports create, read, update, autosave, publish, and delete", async () => {
  await withRepository(async (repository) => {
    const created = await repository.createPost({
      title: "English article title",
      subtitle: "English subtitle",
      excerpt: "An English article summary long enough for validation.",
      content: "English article body with useful words.",
      hiTitle: "हिंदी लेख का शीर्षक",
      hiSubtitle: "हिंदी उपशीर्षक",
      hiExcerpt: "हिंदी लेख का सारांश और विषय।",
      hiContent: "हिंदी लेख का अलग पाठ और विवरण।",
      author: "Test Editor",
      authorId: "test-editor",
      status: "draft",
    });

    assert.equal(created.status, "draft");
    assert.equal(created.hi?.title, "हिंदी लेख का शीर्षक");
    assert.equal((await repository.findPostById(created.id))?.slug, created.slug);
    assert.equal(await repository.findPublishedPost(created.slug), null);

    const updated = await repository.updatePost(created.id, {
      title: "Updated English title",
      excerpt: "Updated English summary with enough content.",
      content: "Updated English content for the article body.",
      hiTitle: "अपडेट किया गया हिंदी शीर्षक",
      hiExcerpt: "अपडेट किया गया हिंदी सारांश।",
      hiContent: "अपडेट किया गया हिंदी लेख पाठ।",
      status: "published",
    });
    assert.equal(updated?.title, "Updated English title");
    assert.equal(updated?.hi?.title, "अपडेट किया गया हिंदी शीर्षक");
    assert.equal(updated?.status, "published");

    const saved = await repository.autosavePost(created.id, {
      title: "Autosaved English title",
      subtitle: "Autosaved English subtitle",
      excerpt: "Autosaved English summary with enough content.",
      content: [{ type: "paragraph", text: "Autosaved English body." }],
      readingTimeMinutes: 1,
      hiTitle: "ऑटोसेव हिंदी शीर्षक",
      hiSubtitle: "ऑटोसेव हिंदी उपशीर्षक",
      hiExcerpt: "ऑटोसेव हिंदी सारांश।",
      hiContent: [{ type: "paragraph", text: "ऑटोसेव हिंदी पाठ।" }],
    });
    assert.equal(saved?.title, "Autosaved English title");
    assert.equal(saved?.hi?.title, "ऑटोसेव हिंदी शीर्षक");
    assert.equal((await repository.findPublishedPost(created.slug))?.id, created.id);
    assert.equal((await repository.listAllPosts()).length, 1);
    assert.equal((await repository.listPublishedPosts()).length, 1);

    const unpublished = await repository.togglePostStatus(created.id);
    assert.equal(unpublished?.status, "draft");
    assert.equal(await repository.deletePost(created.id), true);
    assert.equal(await repository.deletePost(created.id), false);
    assert.equal(await repository.findPostBySlug(created.slug), null);
  });
});

test("JSON repository refuses production writes with a clear persistence error", async () => {
  await withRepository(async (repository, file) => {
    const previousNodeEnv = process.env.NODE_ENV;
    try {
      process.env.NODE_ENV = "production";
      await assert.rejects(
        repository.createPost({
          title: "Production write",
          excerpt: "This should not be stored in a local file.",
          content: "A valid enough body for the repository operation.",
          author: "Test Editor",
          authorId: "test-editor",
        }),
        PersistentStorageRequiredError,
      );
      assert.equal(await readFile(file, "utf8"), "[]\n");
    } finally {
      if (previousNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = previousNodeEnv;
    }
  });
});

test("autosave version checks identify stale writes", () => {
  assert.equal(hasPostSaveConflict(null, "version-1"), false);
  assert.equal(hasPostSaveConflict("version-1", "version-1"), false);
  assert.equal(hasPostSaveConflict("version-1", "version-2"), true);
});
