# Design system

The site is ink on white paper, with orange kept for the one thing to click and a
light blue, like an editor's pencil, for hover and selection. The look comes from
Reuben's own world (newsroom tools, editing marks and his photographs), not from
icons, gradients or cards.

## Color

| Name | Hex | Token | Used for |
| --- | --- | --- | --- |
| Paper | `#ffffff` | (background) | Background |
| Ink | `#1d2433` | `primary` | Headlines, body text, links |
| Graphite | `#5b6472` | `secondary` | Dates, captions, secondary text |
| Rule | `#e2e5ea` | `rule` | Lines between list items |
| Signal orange | `#c2410c` | `accent` | The Open to Work banner and the one main button on a page |
| Blue pencil | `#a8d8ea` | `pencil` | Link hover and text selection only |

Tokens live in `tailwind.config.cjs`, with matching CSS variables in
`src/styles/global.css`.

## Type

- **Newsreader** (`font-serif`) for headlines and article text.
- **Hanken Grotesk** (`font-sans`, the default) for the menu, buttons, dates and the banner.
- **Rock Salt** for the name in the header only.

Sizes step 16, 18, 21, 28, 36 and 48 px. Article text is 19 px Newsreader with a
1.6 line height and stays under about 70 characters a line (`.prose`).
Headings are sentence case. OPEN TO WORK in the banner is the only text in capitals.

## Rules

- Lines, labels and borders appear only when they separate or explain something.
- Lists of posts and projects are lists with a thin rule between items. The exception is `/articles/`, where the two newest posts and the topics are cards with a thin border, no shadow and a darker border on hover.
- Inline links are ink with an underline (`.link`). No arrows on link text.
- Dates read "Nov 4, 2026" (`formatPostDate()`), and meta reads "Nov 4, 2026 in Running".
- Keyboard focus is always visible (an ink outline).
- Motion is limited to the banner opening, and respects `prefers-reduced-motion`.
