# Working on Echoes

Read `docs/DESIGN.md` before writing UI. The full product brief is the specification; this file holds
the rules that are easy to miss.

- **Imports** in `domain/`, `server/`, `content/` and `api/` must be relative and end in `.js`. Vercel
  runs them as unbundled ES modules. The rest of the code follows the same habit.
- **`domain/`** holds zod schemas and pure logic shared by browser and server. Derive types from schemas.
- **`server/`** is never imported by the browser (ESLint enforces it). Every AI feature is a
  `createEndpoint` config: validate, rate limit, prompt, parse, cross-check, and a `mock`.
- **Storage** goes through `createStore`. Components never touch `localStorage`. Use `useStore(store)`.
  Changing a stored shape needs a version bump, a migration and a test.
- **Async actions in components** use `hooks/useAction`.
- **Errors** shown to users come from `RequestError.message`. Use `ErrorNotice`.
- Never invent quotations, citations, dates, links or statistics.
- No `any`, no unexplained casts, no dead controls, no fake data.
- Comments explain why, not what.

Checks: `npm run typecheck`, `npm run lint`, `npm test`, `npm run check:server`, `npm run build`,
`npm run test:e2e`.
