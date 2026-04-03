# Terminal Simulator

A Next.js + TypeScript + Tailwind 4 project that renders a full-screen Chrome mock with draggable terminal windows on top.

The default scene uses:
- a Google search page in Chrome dark mode
- a Next.js query with real data sourced from official Next.js docs and the `vercel/next.js` repository
- Codex CLI-inspired terminal windows with a light macOS Terminal action-log style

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

`browser.tabs`
- Controls the full Chrome tab strip
- Each tab supports `id`, `title`, `kind`, and optional `active`
- `kind` changes the small favicon-style dot color
- The default scene renders 10 tabs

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

Each terminal entry in `terminals` controls one draggable, resizable window.

`theme`
- `"dark"` or `"light"`
- Controls the macOS title bar and terminal body styling
- The current default terminals use `"dark"`

`title`
- Title bar text

`appName`
- Reserved for future non-Codex terminal app variants

`placement`
- Initial position and size, in percentages
- `top`, `left`, `width`, `height`, `zIndex`
- The default scene reads these from `terminalPlacements`

`activity.speed`
- Animation speed for the live coding stream
- Lower numbers advance faster

`activity.items`
- Ordered Codex-style log entries
- Supports:
  - `narrative`
  - `divider`
  - `action`
- `action.children` supports:
  - `tree`
  - `code`
  - `output`
  - `diff`

`activity.actionSpeedPattern`
`activity.narrativeSpeedPattern`
`activity.codeSpeedPattern`
`activity.outputSpeedPattern`
- Optional speed multipliers for different parts of the stream
- This is how one terminal can burst through code faster than its narrative text, or vice versa

## Behavior

### Draggable windows

Terminal windows are movable by dragging the title bar.
The current position is runtime-only and starts from the values in `placement`.

### Resizable windows

Terminal windows can be resized from edges and corners.
The southeast corner includes a visible resize grip.
The current size is runtime-only and starts from the values in `placement`.

### Copy current layout

Press `Cmd+C` on macOS or `Ctrl+C` on other platforms while the page is focused.
The app copies the current terminal placement config to the clipboard in this exact format:

```ts
export const terminalPlacements = {
  "terminal-a": { top: 7, left: 4, width: 31, height: 30, zIndex: 2 },
} satisfies Record<string, WindowPlacement>;
```

You can paste that block back into [lib/scene-data.ts](./lib/scene-data.ts) and reuse it directly.

### Adaptive terminal content

Terminal content adapts to actual rendered window size.
Smaller windows reduce font sizes and spacing automatically.
This keeps the live coding stream visible when windows are narrow or short.

### Animated coding streams

Each terminal has its own Codex-style log, pacing, and file/task content.
The default scene intentionally varies both the pacing and the log structure so the windows do not look cloned.

## File structure

- `app/page.tsx`: page entry
- `components/browser/chrome-browser.tsx`: Chrome shell and browser frame
- `components/browser/google-results-page.tsx`: Google results UI
- `components/terminal/terminal-window.tsx`: draggable and resizable terminal window wrapper
- `components/terminal/codex-terminal-content.tsx`: adaptive Codex CLI-style content with animated work streams
- `components/simulator/terminal-simulator.tsx`: full-screen stage composition and drag stacking
- `components/ui/*`: shared macOS window pieces
- `lib/codex-terminal-mocks.ts`: default Codex action-log mock data
- `lib/scene-data.ts`: all editable scene data
- `lib/simulator-types.ts`: typed config model

## Source basis for current mock data

The default Next.js search content is based on:
- Next.js App Router docs: `https://nextjs.org/docs/app`
- Next.js Learn: `https://nextjs.org/learn`
- Next.js dashboard App Router course: `https://nextjs.org/learn/dashboard-app`
- Next.js getting started chapter: `https://nextjs.org/learn/dashboard-app/getting-started`
- GitHub repo: `https://github.com/vercel/next.js`

## Icon assets

The browser tab favicons are local SVG files in `public/favicons`.
They use MIT-licensed Tabler Icons as non-trademark generic substitutes instead of copyrighted site favicons.
