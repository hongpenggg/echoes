# Architecture

A React single-page app and a handful of stateless functions. No database: the browser holds all user
data.

| Folder                            | Holds                                                                   |
| --------------------------------- | ----------------------------------------------------------------------- |
| `domain/`                         | Zod schemas and pure rules, shared by browser and server                |
| `content/`                        | Authored content: thinkers, topics, sources, lessons                    |
| `server/`                         | Prompts, model calls, parsing, retrieval. Never imported by the browser |
| `api/`                            | One thin file per endpoint                                              |
| `services/`                       | Browser stores and API clients                                          |
| `pages/`, `components/`, `hooks/` | Interface                                                               |

## A debate turn

1. The browser saves the user's message first, then posts the recent transcript to `/api/debate`.
2. `server/endpoint.ts` checks method, size and shape, and applies a rate limit.
3. Keyword retrieval (BM25) picks passages for that thinker. The persona prompt is built on the server
   from the thinker id, so a caller cannot supply their own.
4. The reply must parse as the expected JSON. One repair is tried. A claim may be marked documented
   only if it cites a passage that was supplied. Otherwise it is downgraded to interpretation.
5. The browser stores the reply against the message it answers. If anything fails, the message stays
   and can be retried.

Format rules (rounds, who speaks, when a debate ends) are a state machine in `domain/formats.ts`, not
something the model decides.

## Feedback

Every quoted excerpt in an evaluation or argument map must be found in the transcript, in whole words.
Findings that fail are dropped. A criterion without evidence has no score, not a zero.

## Roundtable

`nextSpeaker` in `domain/roundtable.ts` picks who talks: whoever the user addressed, then anyone who
has not spoken, then a score that favours fewer turns, being answered and being challenged. The model writes one turn for one speaker. It cannot choose
the speaker or settle the status of its own claims.

## Skills and suggestions

`domain/` rules turn past evaluations into a history per skill. A lesson is suggested only when the same
issue appears in several debates, and the debates behind it are shown. No model is involved.

## Content and sources

- Each source record in `content/sources/` names its edition, link and rights. A `quote` passage must
  match that edition word for word; `npm run verify:sources` proves it. Works in copyright are summarised.
- Each figure has a file in `content/thinkers/profiles/`, used by the Library, Compare and the persona
  prompt alike. Adding one means adding it to `index.ts` there.
- Connections state their basis: documented, shared tradition or interpretive comparison. Likeness is never
  presented as influence.
- Simulations in `content/scenarios/` follow fixed rules in `domain/scenario.ts`, with no AI. Raise a
  scenario's `version` when its decisions change, so that saved runs are not misread.
- `contentStatus: 'draft'` shows a notice that no historian has reviewed the text. Change it only after one has.

## Storage

`services/persistence/store.ts` wraps local storage: versioned, validated, with migrations. Unreadable
data is copied to a backup key before anything replaces it. If storage is full or blocked the app says
so and keeps working in memory. Changing a stored shape needs a version bump, a migration and a test.

## Limits worth knowing

- The rate limit is per function instance, so it slows abuse but does not stop it. Use the Vercel
  firewall for a hard limit.
- Keyword retrieval misses paraphrases that share no words with a passage or its concept list.
- Data does not follow a user between devices.
