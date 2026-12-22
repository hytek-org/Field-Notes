# Contributing

Thanks for helping improve Field Notes. Keep changes focused on the publishing starter and preserve the existing English/Hindi authoring workflow.

Before starting a substantial change, search open issues and open a feature request when the intended behavior or integration boundary needs discussion. For setup questions, use the Question form. Do not use public issues for security reports; follow [SECURITY.md](SECURITY.md).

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

Open pull requests against `main`. Explain the behavior change, list the checks you ran, and call out configuration, migration, or provider-specific effects. Include screenshots when they help explain a user-facing change. Never include secrets, credentials, or private user data in screenshots, logs, or example files.

The repository CI workflow runs the test suite, lint, type checks, and production build for pull requests and pushes to `main`. Fix failing checks before asking for review.

## Community standards

Follow the [Code of Conduct](CODE_OF_CONDUCT.md). For help, see [SUPPORT.md](SUPPORT.md). Maintainers can review the [GitHub repository setup checklist](docs/github-setup-checklist.md) for repository-level settings that cannot be stored in this checkout.

## GitHub template setup

To let users create repositories from this starter, maintainers need to enable **Template repository** under **Settings → General**. That setting cannot be enabled from this source tree; see the [repository setup checklist](docs/github-setup-checklist.md).
