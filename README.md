# Field Notes

**A bilingual editorial starter for Next.js.**

Field Notes is an open-source publishing website and Tiptap-powered editorial studio. It includes English and Hindi authoring, a public reading experience, and clear integration points for your own authentication, database, media storage, newsletter, and deployment infrastructure. It is a starter to build on, not a hosted CMS.

## Features

- Next.js App Router, React, and TypeScript.
- English and Hindi routes with independent article titles, summaries, and editor documents.
- Public homepage, searchable article listing, article pages, featured articles, and article navigation.
- Tiptap 3 editor with slash commands, toolbar, bubble menu, syntax-highlighted code, tables, task lists, images, YouTube embeds, text styling, outline, writing statistics, and live preview.
- Draft and published states, featured controls, categories, tags, cover images, article metadata, autosave, and save conflict detection.
- Light and dark themes with shared CSS tokens.
- A demo JSON repository behind a replaceable repository contract.
- An explicit local demo editor adapter that is disabled in production.

## Screenshots

This checkout does not yet include verified screenshots. Capture the current public homepage, an article, and the Studio after configuring local demo access, then add the image files here. No demo or hosted URL is assumed.

## Technology

| Area | Implementation |
| --- | --- |
| Framework | Next.js 16 App Router |
| UI | React 19, Tailwind CSS 4 |
| Language | TypeScript |
| Editor | Tiptap 3 |
| Syntax highlighting | Shiki |
| Demo content storage | Local JSON adapter |
| Tests | Node.js built-in test runner |

## Install and run

Requirements: Node.js 22.6 or newer and npm.

```bash
git clone <your-repository-url> field-notes
cd field-notes
npm install
```

Copy the example environment file:

```bash
cp .env.example .env.local
```

On PowerShell, use `Copy-Item .env.example .env.local`.

Start the public site:

```bash
npm run dev
```

Open `http://localhost:3000`. The root route selects English or Hindi from `Accept-Language`; explicit routes are `/en` and `/hi`.

The Studio is closed until an editor adapter returns an editor user. To explore it locally, set `DEMO_EDITOR=true` in `.env.local` and restart the dev server. The demo identity is only available outside production and is not a sign-in system.

## Environment variables

| Variable | Required | Exposure | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Public | Absolute site URL for canonical, Open Graph, robots, and sitemap metadata. Defaults to `http://localhost:3000`. |
| `DEMO_EDITOR` | No | Server only | Set to `true` for the local demo editor. It is ignored in production. |
| `REVALIDATE_SECRET` | No | Secret | Bearer token for `POST /api/cache-webhook` when an external service needs cache invalidation. Without it the endpoint rejects requests. |

See [.env.example](.env.example). Do not commit `.env.local` or real credentials.

## Rebrand and customize

Set the publication name, description, site URL, logo, favicon, author, locales, and social links in [`src/config/site.ts`](src/config/site.ts). The public navigation, footer, Studio header, page metadata, Open Graph metadata, sitemap, and repository defaults read from this configuration.

The light and dark semantic colors, font mappings, radius, and spacing scale are in [`src/app/globals.css`](src/app/globals.css). Read [docs/customization.md](docs/customization.md) for typography and layout guidance.

## English and Hindi authoring

Articles use the current compatible model in [`src/types/post.ts`](src/types/post.ts): English fields live on the post and the optional Hindi version lives in `post.hi`. Each language stores its own title, subtitle, excerpt, article blocks, and optional Tiptap document. The Studio keeps separate English and Hindi authoring tabs and autosave data.

The Hindi route keeps its existing English fallback for incomplete legacy records. Such an article is canonicalized to English and marked `noindex` until it has a Hindi title, excerpt, and content. See [docs/internationalization.md](docs/internationalization.md) before changing the content model.

## Authentication

`getCurrentUser()` in [`src/lib/session.ts`](src/lib/session.ts) is the session adapter boundary. `requireEditor()` in [`src/lib/dal.ts`](src/lib/dal.ts) protects Studio routes and Server Actions. The autosave Route Handler checks the same editor role. There is no built-in production sign-in flow. Connect your provider before exposing Studio access.

Provider guidance for Supabase Auth, Auth.js, Clerk, and custom sessions is in [docs/authentication.md](docs/authentication.md).

## Database and media

[`src/lib/posts-repository-contract.ts`](src/lib/posts-repository-contract.ts) describes the repository operations used by the app. [`src/lib/posts-repository.ts`](src/lib/posts-repository.ts) is the server-only facade and [`src/lib/posts-json-repository.ts`](src/lib/posts-json-repository.ts) is the local demo adapter.

The JSON adapter is intended for local development and examples. It is read-only for writes in production. File writes are not durable across serverless instances and do not provide database transactions or cross-instance locking. Add a persistent database adapter before enabling production authoring. See [docs/database-integration.md](docs/database-integration.md).

Article and cover images are currently stored as URLs; the starter does not upload files. See [docs/media-storage.md](docs/media-storage.md) to connect Supabase Storage or another provider.

## Deployment

The public site can be deployed to Node.js hosting or Vercel with `NEXT_PUBLIC_SITE_URL` set to the production origin. Configure a real authentication adapter and persistent repository before enabling editorial writes. The default JSON adapter rejects production writes, so it will not silently present local filesystem changes as durable Vercel content.

Deployment details and security checks are in [docs/deployment.md](docs/deployment.md). No one-click deployment button is included because authentication and persistent storage are intentionally unconfigured.

## Scripts and checks

```bash
npm run dev
npm test
npm run lint
npm run typecheck
npm run build
```

`npm test` uses the existing Node.js `node:test` framework. `npm run typecheck` runs `tsc --noEmit`.

## GitHub template repositories

To distribute this as a GitHub template, open the repository’s **Settings → General** and enable **Template repository**. This checkout does not claim that setting is enabled. Contributors can read [CONTRIBUTING.md](CONTRIBUTING.md); bug and feature issue templates are under `.github/ISSUE_TEMPLATE/`.

## License

Field Notes is distributed under the MIT License. See [LICENSE](LICENSE).
