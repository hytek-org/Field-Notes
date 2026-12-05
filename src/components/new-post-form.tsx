"use client";

import { useActionState } from "react";
import {
  createPostAction,
  type CreatePostState,
} from "@/app/[lang]/(studio)/studio/posts/new/actions";

const initialState: CreatePostState = {
  message: "",
};

export function NewPostForm({ lang }: { lang: string }) {
  const [state, formAction, pending] = useActionState(
    createPostAction,
    initialState,
  );

  return (
    <form action={formAction} className="mt-8 max-w-2xl space-y-6">
      <input type="hidden" name="lang" value={lang} />

      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-foreground"
        >
          Title
        </label>
        <input
          id="title"
          name="title"
          required
          minLength={5}
          maxLength={100}
          placeholder="Designing for Clarity"
          className="mt-2 h-11 w-full rounded-xl border border-border/80 bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
        />
        {state.fieldErrors?.title && (
          <p role="alert" className="mt-1.5 text-xs text-destructive">
            {state.fieldErrors.title}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="excerpt"
          className="block text-sm font-medium text-foreground"
        >
          Summary
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          required
          minLength={15}
          maxLength={240}
          rows={3}
          placeholder="A concise summary of the article..."
          className="mt-2 w-full rounded-xl border border-border/80 bg-card p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
        />
        {state.fieldErrors?.excerpt && (
          <p role="alert" className="mt-1.5 text-xs text-destructive">
            {state.fieldErrors.excerpt}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="content"
          className="block text-sm font-medium text-foreground"
        >
          Article body
        </label>
        <textarea
          id="content"
          name="content"
          required
          minLength={30}
          rows={10}
          placeholder="Write your article paragraphs separated by blank lines..."
          className="mt-2 w-full rounded-xl border border-border/80 bg-card p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
        />
        {state.fieldErrors?.content && (
          <p role="alert" className="mt-1.5 text-xs text-destructive">
            {state.fieldErrors.content}
          </p>
        )}
      </div>

      {state.message && (
        <p role="status" className="text-sm text-muted-foreground">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "Publishing..." : "Publish article"}
      </button>
    </form>
  );
}
