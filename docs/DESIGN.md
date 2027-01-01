# Design system

The look is a contemporary intellectual workspace: dark navy, electric blue, antique gold. Four ideas
hold it together. New screens should follow them.

## 1. The echo mark replaces portraits

`EchoMark` draws one ring for every century since a person died. Socrates has 24, Feynman has one.
Fictional characters have three dashed rings, because they have no century. We hold no licensed
portraits, so nothing may stand in for a likeness.

## 2. The typeface says where the words come from

- Lexend is the interface, and everything a simulation says.
- Gentium Book Plus (`documented` utility) is **only** for words traced to a checked source. Never use
  it for headings, decoration or AI output.

## 3. Colour has one meaning each

| Token                  | Use                                                |
| ---------------------- | -------------------------------------------------- |
| `ink`, `slate`, `rise` | Page, panel, hover or selected                     |
| `well`                 | Inputs                                             |
| `line`, `edge`         | Dividers, control borders                          |
| `chalk`, `mist`        | Text, secondary text                               |
| `signal`, `beam`       | The user's actions, as fill and as text            |
| `gilt`                 | Documented history: dates, rings, verified sources |
| `ember`, `fern`        | Problems and destructive actions, success          |

The Tailwind default palette is switched off. Never write a raw hex value in a component. Never rely on
colour alone to carry meaning.

## 4. Debates read like a printed dialogue

Speakers sit in the margin and text runs in a 66-character column. No chat bubbles.

## Layout and type

- Everything is left aligned to one edge. Pages use `Page` and `Section`.
- Prefer rows with dividers to grids of boxes. Use a bordered panel only when content is a separate
  object, and never put a panel inside a panel.
- Page titles are light (300). Labels are medium (500). Nothing is set in capitals.
- No label above a heading, no middle dots between facts, no arrows after link text.
- Touch targets are at least 44px on phones.
- Movement answers an action or shows that work is going on. The one exception is the opening mark on
  Home. All of it respects `prefers-reduced-motion`.

## Writing

- Sentence case, plain verbs, "you". A button names what happens: "Start the debate".
- Errors say what happened and what to do. They do not apologise.
- Empty states offer the next step.
- Never suggest that debating is about winning.
- Say "AI simulation" wherever a persona speaks.
