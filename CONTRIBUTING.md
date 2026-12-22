# Contributing

Thanks for helping improve Field Notes. Keep changes focused on the publishing starter and preserve the existing English/Hindi authoring workflow.

## Development setup

1. Use Node.js 22.6 or newer.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `DEMO_EDITOR=true` locally only if you need to use the Studio.
5. Start the app with `npm run dev`.

Before opening a pull request, run:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Change guidelines

- Read the applicable installed Next.js documentation in `node_modules/next/dist/docs/` before changing framework APIs.
- Keep authentication, database, media, and newsletter integrations optional unless a change explicitly implements one.
- Do not add customer claims, testimonials, statistics, repository URLs, or hosted demo URLs without verification.
- Preserve the separate English and Hindi article documents and their save behavior.
- Add or update focused tests for changes to locale handling, authorization, repository operations, or article serialization.
- Update the relevant docs when configuration or integration behavior changes.

## Pull requests

Explain the behavior change, list the checks you ran, and include screenshots only when they are captures of the current app. Never include secrets in screenshots, logs, or example files.

## GitHub template setup

If you are publishing this as a starter template, enable **Template repository** in GitHub repository settings after creating the repository. That setting cannot be enabled from this source tree.
