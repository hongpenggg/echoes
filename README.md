# Echoes

Practise arguing with AI simulations of historical and fictional thinkers, then see what your
argument rested on. Live at [echoesofwisdom.vercel.app](https://echoesofwisdom.vercel.app).

Every persona is an AI simulation. Replies can be wrong and are never quotations. Words shown as
documented come from a checked source, in a different typeface.

## Run it

Needs Node 22 or later.

```bash
npm ci
cp .env.example .env.local   # add an OpenRouter key
npm run dev                  # http://localhost:3000, with the API
```

Without a key, `npm run dev:mock` serves clearly labelled mock replies.

## Configuration

All variables are read on the server. Never give a key a `VITE_` prefix. See
[.env.example](.env.example) for the full list.

| Variable                                | Needed          | Purpose                               |
| --------------------------------------- | --------------- | ------------------------------------- |
| `OPENROUTER_API_KEY_1` to `_3`          | One, for AI     | Keys, tried in order                  |
| `OPENROUTER_MODEL`                      | No              | Model for every feature               |
| `OPENROUTER_MODEL_EVALUATOR` and others | No, recommended | Model for one job                     |
| `APP_URL`                               | No              | Referring site sent to OpenRouter     |
| `ECHOES_MOCK_AI`                        | No              | Mock replies for local work and tests |

The default model, `openrouter/free`, picks any free model for each request, so quality varies.
Name a model for the evaluator if you want feedback to be consistent.

## Checks

| Command                  | What it does                                                   |
| ------------------------ | -------------------------------------------------------------- |
| `npm run typecheck`      | Strict TypeScript, browser and server                          |
| `npm run lint`           | ESLint with accessibility and hooks rules                      |
| `npm run format:check`   | Prettier                                                       |
| `npm test`               | Unit and component tests                                       |
| `npm run check:server`   | Loads each API function as Vercel does: unbundled ES modules   |
| `npm run build`          | Production build                                               |
| `npm run test:e2e`       | Playwright and axe against the build, with mock replies        |
| `npm run verify:sources` | Opens each source and looks for each quotation (needs network) |

CI runs all but the last on every pull request.

## Deploy

Vercel builds the site and serves `api/*.ts` as functions. Set the variables above in Project
Settings. GitHub Pages is no longer used, because it cannot run the API.

## Your data

Debates stay in the browser's local storage. There are no accounts. Text is sent to the AI service
only to produce a reply, analysis or feedback. Journey has a backup download and a delete button.

## More

[Architecture](docs/ARCHITECTURE.md), [design system](docs/DESIGN.md),
[working on the code](docs/AGENT_GUIDE.md).
