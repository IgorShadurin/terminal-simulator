# Terminal Simulator

Terminal Simulator is a configurable Chrome and terminal workspace for demos, landing pages, product mockups, launch videos, and screenshots.

It recreates a realistic browser scene with stacked macOS-style windows and animated coding activity, so you can present Codex, Claude, Chrome, Google search results, and other AI or CLI workflows in a way that feels believable on first view.

## What You Get

- A full-screen Chrome mock with multiple tabs.
- Draggable and resizable macOS-style terminal windows.
- Animated terminal activity for Codex-style coding sessions.
- Reusable window layouts that you can copy back into the project config.
- Dark mode and light mode support.
- Configurable tabs, titles, prompts, placements, sizes, and mocked terminal logs.

## Who This Is For

Use this project if you need to:

- build a hero section for an AI coding product
- create marketing screenshots without recording a real session
- mock Codex, Claude, or other terminal-first workflows
- present a browser plus agent workspace in a realistic way
- reuse one layout across product pages, decks, and social assets

## Default Scene

The default setup shows:

- Chrome in dark mode
- a Google-style search results page about Next.js
- multiple active tabs
- six animated terminal windows on top of the browser
- Codex CLI-inspired terminal streams with different speeds and different tasks

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## How To Customize

All customization is done in code.

Main file:
- [lib/scene-data.ts](./lib/scene-data.ts)

Types:
- [lib/simulator-types.ts](./lib/simulator-types.ts)

You can change:

- browser theme
- search query
- Chrome tabs and titles
- terminal titles
- terminal themes
- window positions and sizes
- mocked coding activity
- animation speed patterns

## Save A Layout

Move and resize the windows in the browser.

Then press:

- `Cmd+C` on macOS
- `Ctrl+C` on Windows or Linux

The current window placements are copied in a ready-to-paste config format.

You can paste that export back into [lib/scene-data.ts](./lib/scene-data.ts) and reuse the exact layout later.

## Why It Looks Better Than A Static Mock

This project is designed to feel active instead of flat.

- Each terminal has different content.
- Each terminal runs at a different speed.
- Code, diffs, outputs, waits, and edits are rendered as separate log actions.
- The browser and terminal layers are configurable without rewriting the UI.

## Typical Use Cases

- AI product landing pages
- startup demos
- product teaser videos
- launch screenshots
- portfolio case studies
- presentation backgrounds
- interactive storytelling for developer tools

## Technical Footer

Framework:
- Next.js
- TypeScript
- Tailwind CSS 4

Key project files:
- `app/page.tsx`: page entry
- `components/browser/chrome-browser.tsx`: Chrome shell
- `components/browser/google-results-page.tsx`: Google-style results UI
- `components/terminal/terminal-window.tsx`: draggable and resizable terminal window
- `components/terminal/codex-terminal-content.tsx`: animated terminal log renderer
- `components/terminal/terminal-code-line.tsx`: syntax-highlighted code line renderer
- `components/simulator/terminal-simulator.tsx`: stage composition and placement export
- `lib/codex-terminal-mocks.ts`: default terminal activity mocks
- `lib/scene-data.ts`: editable scene configuration
- `lib/simulator-types.ts`: typed config model

Notes:
- Browser tab icons are local SVG assets in `public/favicons`.
- Terminal streams are capped in memory so the animation can run indefinitely without unbounded growth.
- The default search content is based on official Next.js documentation and the `vercel/next.js` repository.
