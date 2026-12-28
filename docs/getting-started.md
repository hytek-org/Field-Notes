# Getting Started

Field Notes is an open-source publication and editorial studio starter built with Next.js. Use this guide to run the public site locally, explore the demo editor, and find the next integration point when you are ready to customize it.

> The included editor identity and JSON content store are for local demonstration only. They are not production authentication or durable storage.

## What you can build

- A public journal with a homepage, searchable article index, article pages, and featured stories.
- An English and Hindi reading experience with independent article content for each language.
- A Tiptap-powered editorial studio with drafts, publishing controls, taxonomy, autosave, and live preview.
- Your own production site by connecting an authentication provider, a persistent repository, and media storage.

## Screenshots

The screenshots below are part of the repository and display directly in this guide.

![Field Notes public publication homepage](/marketing/public-site.jpg)

![Searchable article index with topic filters](/marketing/public-blog.png)

![Editorial Studio article management](/marketing/editorial-studio.jpg)

![Article authoring with the rich text editor](/marketing/en-authoring.jpg)

![English and Hindi editions with light and dark themes](/marketing/themes.jpg)

## Requirements

- Node.js 22.6 or newer
- npm
- Git

## Run the site locally

Clone the repository and install dependencies:

```bash
git clone https://github.com/webmixstudio/Field-Notes.git
cd Field-Notes
npm install
```

Create your local environment file:

```bash
cp .env.example .env.local
```

On Windows PowerShell, use `Copy-Item .env.example .env.local`.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route chooses English or Hindi from the browser language preference. Use `/en` or `/hi` to open a specific language.

## Explore the Editorial Studio

The Studio is closed by default because this starter does not include production sign-in. To explore the local demo editor:

1. Open `.env.local`.
2. Set `DEMO_EDITOR=true`.
3. Restart `npm run dev`.
4. Visit `/studio`.

The demo identity is available only outside production. It is a local development convenience, not a sign-in system. Do not rely on it to protect a deployed site.

The editor uses sample posts from `src/data/posts.json`. Changes made through the local JSON adapter are for development and are not durable across serverless instances. Before enabling production authoring, connect real authentication and persistent storage.

## Project map

| Location | Purpose |
| --- | --- |
| `src/app/[lang]/` | English and Hindi publication and Studio routes |
| `src/app/(marketing)/` | Marketing pages and repository-backed documentation |
| `src/components/` | Shared publication, editor, and interface components |
| `src/config/site.ts` | Publication name, description, URL, locales, and social links |
| `src/app/globals.css` | Shared light and dark color, typography, and radius tokens |
| `src/lib/posts-repository-contract.ts` | Server-side contract for article data adapters |
| `src/lib/posts-json-repository.ts` | Local demo JSON repository adapter |
| `src/lib/session.ts` | Authentication/session adapter boundary |
| `docs/` | Setup and integration guides |

## Configure the site

### Publication identity and appearance

Update `src/config/site.ts` to change the publication name, description, site URL, logo, author, locales, and social links. The public navigation, footer, and metadata use this configuration.

The shared light and dark theme colors are CSS variables in `src/app/globals.css`. Keep the semantic tokens and contrast relationships intact when rebranding. For typography, layouts, and component guidance, see [Customization](/documentation/customization).

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Public site origin used for canonical, Open Graph, robots, and sitemap URLs. |
| `DEMO_EDITOR` | No | Enables the demo editor identity during local development only. |
| `REVALIDATE_SECRET` | No | Bearer token for the cache webhook when an external service needs cache invalidation. |

Keep real secrets out of `NEXT_PUBLIC_*` variables and do not commit `.env.local`.

## Useful commands

```bash
npm run dev       # Start the local development server
npm test          # Run the Node.js test suite
npm run lint      # Check the code with ESLint
npm run typecheck # Run TypeScript without emitting files
npm run build     # Create a production build
npm run start     # Serve the production build
```

## Before production

The starter intentionally leaves production-specific integrations to your project:

1. **Authentication:** implement a trusted session provider and enforce editor roles on the server. See [Authentication](/documentation/authentication).
2. **Article storage:** replace the local JSON adapter with a persistent database adapter. See [Database Integration](/documentation/database-integration).
3. **Media uploads:** connect a storage provider; article and cover images are currently represented by URLs. See [Media Storage](/documentation/media-storage).
4. **Deployment:** set the production site URL and review the deployment checklist. See [Deployment](/documentation/deployment).

The default JSON adapter rejects production writes. Do not expose the Studio for real publishing until authentication and durable storage are configured.

## More documentation

- [Branding](/documentation/branding)
- [Customization](/documentation/customization)
- [Newsletter integration](/documentation/newsletter)
- [Authentication](/documentation/authentication)
- [Database Integration](/documentation/database-integration)
- [Media Storage](/documentation/media-storage)
- [Internationalization](/documentation/internationalization)
- [Deployment](/documentation/deployment)