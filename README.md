# Arrived

Next.js application prepared to ship as a custom Microsoft Teams personal app.

## Local development

- Install dependencies once: `npm install`.
- Run the dev server: `npm run dev` (defaults to http://localhost:3000).
- Lint the project: `npm run lint`.

A Teams-specific surface is available at `/teams` and automatically loads the Microsoft Teams JavaScript SDK when it detects the app running inside a tab.

## Make a Teams app package

1. Host the app on an HTTPS URL that Teams can reach (for example, `https://arrived.example.com`).
2. Export the values listed below (or add them to your `.env.local`).
3. Run `npm run build:teams`.
4. Find the resulting zip file in `dist/teams-manifest/arrived-teams-<version>.zip` and upload it to the [Teams Developer Portal](https://dev.teams.microsoft.com/apps) as a custom app.

### Environment variables used by `build:teams`

| Variable | Required | Description |
| --- | --- | --- |
| `TEAMS_HOST_URL` | ✅ | HTTPS origin where this Next.js app is hosted (e.g. `https://arrived.example.com`). |
| `TEAMS_HOST_DOMAIN` | ➖ | Domain override for `validDomains` (falls back to the hostname parsed from `TEAMS_HOST_URL`). |
| `TEAMS_APP_ID` | ✅ (recommended) | Stable GUID for the Teams app. A random one is generated if omitted, but the ID would change every run. |
| `TEAMS_AAD_APP_ID` | ➖ | Azure AD application ID if you leverage SSO. Defaults to all zeros. |
| `TEAMS_APP_VERSION` | ✅ | Semantic version for the package (e.g. `1.0.3`). Defaults to `1.0.0`. |
| `TEAMS_APP_NAME_SHORT` / `TEAMS_APP_NAME_FULL` | ➖ | Overrides for the display name. |
| `TEAMS_APP_SHORT_DESCRIPTION` / `TEAMS_APP_LONG_DESCRIPTION` | ➖ | Copy used in the manifest. |
| `TEAMS_APP_PRIVACY_URL` / `TEAMS_APP_TERMS_URL` | ➖ | Links surfaced in the Teams store listing (default to `<host>/privacy` and `<host>/terms`). |

The script fills in `teams/manifest.template.json`, copies the Teams-ready icons from `teams/assets`, and zips the bundle.

## Why this works inside Teams

- `next.config.ts` adds the `frame-ancestors` CSP directive and relaxes `X-Frame-Options` so Microsoft Teams can iframe the site.
- The `/teams` route contains UI tailored for a personal tab and calls `microsoftTeams.app.initialize()` via a lightweight client-only component.
- Generated icons follow Teams guidelines (192 × 192 color, 32 × 32 outline) and live under `teams/assets` for reuse.

Deploy the built Next.js app wherever you normally host it, generate a fresh Teams package with the production URL, and upload that zip to your tenant to sideload or publish the custom app.
