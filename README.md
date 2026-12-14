# Funded Frontend

Next.js frontend for Funded — verified Canadian graduate funding opportunities and recruiting professors.

## Features

- Public landing, funding browse, funding detail, professors, and auth pages.
- Workspace with funding directory, professor directory, saved items, tracked applications, outreach log, and settings.
- Auth integration with the Funded staging API through a same-origin Next.js proxy (`/api/v1/*`).
- Light, dark, and system theme support.

## Getting started

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `FUNDED_API_URL` | No | Server-side origin used by the API proxy. Defaults to `https://funded-api-staging.onrender.com`. |
| `NEXT_TELEMETRY_DISABLED` | No | Set to `1` to disable Next.js telemetry. |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Start the production server. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Run TypeScript type checking. |
| `npm run check` | Run lint and typecheck together. |

## CI and security

GitHub Actions workflows are in `.github/workflows/`:

- **CI** — installs clean dependencies and runs lint, typecheck, and production build on pushes and pull requests to `main`.
- **CodeQL** — static analysis with `security-and-quality` queries on pushes, pull requests, and weekly.
- **Security** — dependency review on pull requests (advisory until Dependency Graph / dependency review access is enabled for the repository) and `npm audit --audit-level=high` on pushes, pull requests, and weekly.

Dependabot is configured in `.github/dependabot.yml` for npm packages and GitHub Actions.

### Recommended repository settings

- Protect `main` and require the **CI**, **CodeQL**, and **Security** checks before merging.
- Enable secret scanning and push protection in repository security settings.
- Keep **Dependabot alerts** and **Dependabot security updates** enabled.
