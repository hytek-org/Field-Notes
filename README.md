# Field Notes

<p align="center">
  <strong>A bilingual editorial starter for Next.js.</strong><br />
  A considered reading experience and Tiptap-powered studio for publishing in English and Hindi.
</p>

<p align="center">
  <a href="https://github.com/hytek-org/Field-Notes/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/hytek-org/Field-Notes/actions/workflows/ci.yml/badge.svg?branch=main" /></a>
  <a href="https://github.com/hytek-org/Field-Notes/blob/main/LICENSE"><img alt="MIT license" src="https://img.shields.io/github/license/hytek-org/Field-Notes" /></a>
  <a href="https://nodejs.org/"><img alt="Node.js 22.6 or newer" src="https://img.shields.io/badge/Node.js-22.6%2B-339933?logo=node.js&logoColor=white" /></a>
</p>

<p align="center">
  <img src="public/marketing/hero-studio.png" alt="Field Notes public publication and editorial studio preview" width="100%" />
</p>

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

The gallery uses the product visuals maintained in [`public/marketing/`](public/marketing/). They show the publication, responsive reading surfaces, and editorial workflows; exact content and appearance can vary with configuration.

<table>
  <tbody>
    <tr>
      <td width="50%">
        <img src="public/marketing/public-site.jpg" alt="Public publication homepage" width="100%" loading="lazy" />
        <p><strong>Public publication</strong><br /><sub>Homepage and featured article layout</sub></p>
      </td>
      <td width="50%">
        <img src="public/marketing/public-blog.png" alt="Searchable article index with category filters" width="100%" loading="lazy" />
        <p><strong>Journal index</strong><br /><sub>Search, topic filters, and article cards</sub></p>
      </td>
    </tr>
    <tr>
      <td width="50%">
        <img src="public/marketing/public-mobile-blog.jpg" alt="Mobile article index and article reading views" width="100%" loading="lazy" />
        <p><strong>Mobile reading</strong><br /><sub>Responsive journal and article views</sub></p>
      </td>
      <td width="50%">
        <img src="public/marketing/themes.jpg" alt="Light and dark English and Hindi reading themes" width="100%" loading="lazy" />
        <p><strong>Language and themes</strong><br /><sub>English and Hindi with light and dark modes</sub></p>
      </td>
    </tr>
    <tr>
      <td width="50%">
        <img src="public/marketing/editorial-studio.jpg" alt="Editorial Studio article management view" width="100%" loading="lazy" />
        <p><strong>Editorial Studio</strong><br /><sub>Draft and published article management</sub></p>
      </td>
      <td width="50%">
        <img src="public/marketing/en-authoring.jpg" alt="English article authoring form and rich text editor" width="100%" loading="lazy" />
        <p><strong>English authoring</strong><br /><sub>Article details, taxonomy, and editing tools</sub></p>
      </td>
    </tr>
    <tr>
      <td width="50%">
        <img src="public/marketing/hi-authoring.jpg" alt="Hindi article authoring form and rich text editor" width="100%" loading="lazy" />
        <p><strong>Hindi authoring</strong><br /><sub>A separate Hindi edition and editor document</sub></p>
      </td>
      <td width="50%">
        <img src="public/marketing/our-editor.jpg" alt="New article editor with publishing and taxonomy controls" width="100%" loading="lazy" />
        <p><strong>Writing workflow</strong><br /><sub>New article composition and publishing controls</sub></p>
      </td>
    </tr>
    <tr>
      <td width="50%">
        <img src="public/marketing/tiptap-editor.png" alt="Tiptap editor with formatting toolbar and slash command menu" width="100%" loading="lazy" />
        <p><strong>Tiptap editor</strong><br /><sub>Formatting, structured content, and editor commands</sub></p>
      </td>
      <td width="50%">
        <img src="public/marketing/pen-write.jpg" alt="Fountain pen writing on a notebook" width="100%" loading="lazy" />
        <p><strong>Editorial imagery</strong><br /><sub>A quiet visual for the writing experience</sub></p>
      </td>
    </tr>
  </tbody>
</table>

<p align="center">
  <img src="public/marketing/architecture-img.jpg" alt="Desktop, tablet, and mobile publication preview" width="100%" loading="lazy" />
</p>
<p align="center"><sub>Responsive publication preview across desktop, tablet, and mobile.</sub></p>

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
git clone https://github.com/hytek-org/Field-Notes.git
cd Field-Notes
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
| `NEWSLETTER_API_URL` | No | Server only | Optional REST endpoint for footer newsletter signups. Production endpoints must use HTTPS. |
| `NEWSLETTER_API_KEY` | No | Secret | Optional Bearer token sent only to `NEWSLETTER_API_URL`. |

See [.env.example](.env.example). Do not commit `.env.local` or real credentials.
The [newsletter integration guide](docs/newsletter.md) documents the REST contract, consent flow, API responses, provider adapters, and production rate-limiting requirements.

The bilingual Privacy & Terms page is available at `/en/legal` and `/hi/legal`. Review the deployment-specific policy text and contact address before production; see [docs/legal.md](docs/legal.md).

## Rebrand and customize

Set the publication name, description, site URL, logo, favicon, author, privacy contact, locales, and social links in [`src/config/site.ts`](src/config/site.ts). The public navigation, footer, Studio header, page metadata, Open Graph metadata, sitemap, and repository defaults read from this configuration.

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

## GitHub and community

Start with [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution process. Use the issue forms for bugs, feature requests, and project questions. Read [SUPPORT.md](SUPPORT.md) for help channels and [SECURITY.md](SECURITY.md) before reporting a vulnerability.

Maintainers can use the [GitHub repository setup checklist](docs/github-setup-checklist.md) for branch protection, security settings, repository metadata, and template-repository setup. The public repository is not currently configured as a GitHub template; enable that setting only when you want users to create repositories from this starter.

## License

Field Notes is distributed under the MIT License. See [LICENSE](LICENSE).
