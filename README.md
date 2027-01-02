# Echoes

Practise arguing with AI simulations of historical and fictional thinkers, then see what your
argument rested on. Live at [echoesofwisdom.vercel.app](https://echoesofwisdom.vercel.app).

Every persona is an AI simulation. Replies can be wrong and are never quotations. Words shown as
documented come from a checked source, in a different typeface.

## What is in it

- **Arena**: five debate formats, a report that quotes the words it judges, an argument map, replay and
  rewriting. At a roundtable, two to five thinkers answer each other.
- **Library**: 40 figures with sourced profiles, a comparison page and a map of intellectual connections.
- **Academy**: 31 lessons, 20 fallacies, a daily challenge and two historical simulations.
- **Journey**: saved debates, skills over time, a journal and a belief timeline.

Profiles, lessons and simulations were drafted with AI help. Quotations are checked against the
editions they cite, but no historian has reviewed the content, and profiles and simulations say so.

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

Everything stays in the browser's local storage. There are no accounts. Debate and roundtable text goes
to the AI service only to produce a reply, analysis or feedback. The journal, beliefs and simulations
are never sent, and a test keeps it that way. Journey has a backup download and a delete button.

## More

[Architecture](docs/ARCHITECTURE.md), [design system](docs/DESIGN.md),
[working on the code](docs/AGENT_GUIDE.md).
