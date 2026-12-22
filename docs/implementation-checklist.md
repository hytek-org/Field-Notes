# Repository implementation checklist

This checklist records the repository findings and changes made for the starter release.

## Audit findings

- [x] Next.js 16.5 App Router, React 19, TypeScript, Tailwind CSS 4, Tiptap 3, and Shiki are installed.
- [x] The post model stores English fields at the root and independent Hindi fields/documents under `hi`; no migration was needed.
- [x] `getCurrentUser()` previously returned an editor unconditionally.
- [x] Studio actions and autosave had checks, but the Studio layout did not.
- [x] The JSON repository performed local filesystem writes and had no separately named contract.
- [x] The footer showed a local-only newsletter success state, and the activity widget only sent heartbeats.
- [x] Unused marketing sections included fabricated testimonials, pricing, and customer statistics.
- [x] Existing tests use Node's built-in `node:test`; the package had no test script.
- [x] `.env.example` was ignored by `.gitignore`.

## Implementation

- [x] Add centralized site branding and use it in public navigation, footer, Studio header, metadata, sitemap, and defaults.
- [x] Make demo auth explicit, local-only, and unavailable in production; guard the Studio layout and keep mutation checks.
- [x] Split the post contract from the JSON adapter and reject production writes through the demo adapter.
- [x] Keep the current English/Hindi document shape and add translation-aware metadata, canonical URLs, alternates, and sitemap entries.
- [x] Disable newsletter signup until a provider integration exists and remove unsupported/unused marketing content.
- [x] Document customization, branding, authentication, database, media, localization, and deployment.
- [x] Add an environment example, test and typecheck scripts, contribution guidance, and GitHub issue templates.
- [ ] Capture and add verified screenshots from the running app.
- [ ] Configure an actual production auth provider, database, media provider, and deployment environment when a project adopts the starter.
