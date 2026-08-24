# AlSaedy HIS API — Jumum

Public API reference for the **Jumum branch** endpoints of the AlSaedy HIS backend,
plus the partner portal and admin area.

It is a sibling of [`AlSaedy-HIS-Api`](../AlSaedy-HIS-Api), which documents the
Makkah endpoints. The two apps share the same backend, the same partner accounts
and the same API keys — they differ only in which endpoints they document.

| | Makkah app | Jumum app (this one) |
| --- | --- | --- |
| Endpoints | `/api/v1/PatientInfoBy*` | `/api/v1/jumum/*` |
| Dev port | 5173 (vite) | 5173 (vite) |
| Served port | 5175 | 5176 |
| PM2 app | `alsaedy-api-docs` | `alsaedy-jumum-api-docs` |

## Running

```bash
pnpm install
npm run dev        # vite dev server
npm run build      # tsc -b && vite build
npm run preview    # preview the production build
npm run lint       # oxlint
```

Production is served by `server.js` (Express, static `dist/` + SPA fallback):

```bash
npm run pm2:start   # or: npm run deploy  (build + pm2 restart)
npm run pm2:logs
```

Both apps can run at once — this one listens on 5176.

## Configuration

Copy `.env.example` to `.env.local` and adjust. Vite only exposes `VITE_*` to the client.

- `VITE_API_BASE_URL` — where this app's own requests go (portal login, API keys, admin).
- `VITE_API_DOCS_BASE_URL` — what the reference pages and code samples print. The
  version segment is parsed off it to label the docs ("REST · v1").

Both must include the `/api/<version>` prefix. Endpoint paths already carry their
own `/jumum/` segment, so the base URL is the same as the Makkah app's.

## Adding an endpoint

Endpoint documentation is plain data — no JSX to touch.

1. Add a definition in `src/data/endpoints/`, exporting an `EndpointDef`.
2. Import it in `src/data/catalog.ts` and add it to the `endpoints` array.

The catalog page, sidebar, group counts, search and the reference page all derive
from that array. Field tables and worked examples live in `src/data/shared/`, so
two endpoints over the same resource stay in step.

`src/data/types.ts` documents the shape: `params` drives the parameter table,
`responseFields` the response table, `exampleRequest` / `exampleResponse` the code
pane. Set `exampleRequest` when the params table breaks a nested body into dotted
rows (`pagination.pageSize`) that would not reassemble into valid JSON.

## Layout

```
src/
  data/            endpoint catalog, groups, shared field tables and examples
  pages/           catalog, reference, portal (partner), admin
  components/
    catalog/       cards and filters on the index
    detail/        sidebar, params/response tables, code samples
    shared/        logo, theme toggle, method pill, code block
    ui/            shadcn primitives
  context/         partner and admin auth
  lib/             api clients, code-sample builders, helpers
```

## Disabled endpoints

The four `ByID` list endpoints (visits, medical records, lab reports, radiology
reports) are commented out in `src/data/catalog.ts` and in the backend routes.
Their definition files are kept intact — uncomment the import and the array entry
here, and re-enable the route and handler in the backend, to restore one.
