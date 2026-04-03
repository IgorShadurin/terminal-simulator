# Terminal Simulator

A Next.js + TypeScript + Tailwind 4 project that renders a full-screen Chrome mock with draggable terminal windows on top.

The default scene uses:
- a Google search page in Chrome dark mode
- a Next.js query with real data sourced from official Next.js docs and the `vercel/next.js` repository
- Codex CLI-inspired terminal windows with dark Terminal-style visuals

## Run

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Configuration

All scene configuration lives in [lib/scene-data.ts](./lib/scene-data.ts).
All config types live in [lib/simulator-types.ts](./lib/simulator-types.ts).
There is no runtime settings panel. Configuration is code-only.

### Browser config

`browser.theme`
- `"dark"` or `"light"`
- Controls Chrome shell and Google page styling

`browser.activeTabTitle`
- The visible Chrome tab label

`browser.address`
- The address shown in the Chrome address bar

`browser.query`
- The Google query shown in the search input

`browser.navItems`
- The top navigation row under the search input

`browser.filters`
- The suggestion chips row

`browser.stats`
- The result count line

`browser.overview`
- AI Overview content block
- Includes `label`, `text`, `bullets`, and `source`

`browser.sidePanel`
- Right-side summary cards next to the overview

`browser.results`
- Standard search results list
- Each result includes `title`, `url`, `breadcrumb`, `snippet`
- Optional `sitelinks` render a two-column sitelink block under a result

`browser.relatedSearches`
- Right-column related search pills

### Terminal config

Each terminal entry in `terminals` controls one draggable window.

`theme`
- `"dark"` or `"light"`
- Controls the macOS title bar and terminal body styling

`title`
- Title bar text

`appName`
- Reserved for future non-Codex terminal app variants

`placement`
- Initial position and size, in percentages
- `top`, `left`, `width`, `height`, `zIndex`

`startup.version`
- Version text in the Codex startup box

`startup.model`
- Model text in the Codex startup box

`startup.directory`
- Directory text in the Codex startup box

`tip`
- Tip line under the startup box

`statusLine`
- Optional startup or activity line

`prompt`
- Prompt row text

`footer`
- Footer status line

## Behavior

### Draggable windows

Terminal windows are movable by dragging the title bar.
The current position is runtime-only and starts from the values in `placement`.

### Adaptive terminal content

Terminal content adapts to actual rendered window size.
Smaller windows reduce font sizes and spacing automatically.
This keeps the startup card, prompt bar, and footer readable when windows are narrow.

## File structure

- `app/page.tsx`: page entry
- `components/browser/chrome-browser.tsx`: Chrome shell and browser frame
- `components/browser/google-results-page.tsx`: Google results UI
- `components/terminal/terminal-window.tsx`: draggable terminal window wrapper
- `components/terminal/codex-terminal-content.tsx`: adaptive Codex CLI-style content
- `components/simulator/terminal-simulator.tsx`: full-screen stage composition and drag stacking
- `components/ui/*`: shared macOS window pieces
- `lib/scene-data.ts`: all editable scene data
- `lib/simulator-types.ts`: typed config model

## Source basis for current mock data

The default Next.js search content is based on:
- Next.js App Router docs: `https://nextjs.org/docs/app`
- Next.js Learn: `https://nextjs.org/learn`
- Next.js dashboard App Router course: `https://nextjs.org/learn/dashboard-app`
- Next.js getting started chapter: `https://nextjs.org/learn/dashboard-app/getting-started`
- GitHub repo: `https://github.com/vercel/next.js`
