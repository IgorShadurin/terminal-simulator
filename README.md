# Terminal Simulator

Terminal Simulator helps you present animated AI coding workflows inside a realistic desktop scene.

It creates a believable Chrome workspace with macOS-style terminals on top, so you can produce launch screenshots, landing page visuals, social assets, product demos, docs graphics, and storytelling mockups for tools like Codex, Claude, and other terminal-first agents. The terminal content is dynamic by default: commands stream in, answers grow, diffs appear, and the scene keeps moving instead of behaving like a static screenshot.

[![Terminal simulator demo video preview](./public/readme/terminal-simulator-demo-preview.jpg)](./public/readme/terminal-simulator-demo.mp4)

[![Default workspace](./public/readme/optimized/default-workspace.png)](./public/readme/full/default-workspace.png)

[![Three-terminal layout](./public/readme/optimized/three-terminal-layout.png)](./public/readme/full/three-terminal-layout.png)

[![Single focus terminal](./public/readme/optimized/focus-terminal-layout.png)](./public/readme/full/focus-terminal-layout.png)

## Why People Use It

- Show an active, animated AI coding workspace without recording a real session.
- Create polished screenshots for websites, docs, product pages, and social posts.
- Mock Codex CLI, Claude workflows, browser research, Chrome tabs, and coding activity in one scene.
- Reuse one layout across demos, investor decks, launch videos, and portfolio case studies.

## What The Project Includes

- A full-screen Chrome mock with multiple configurable tabs.
- A Google-style results page that sits inside Chrome.
- Draggable and resizable terminal windows with macOS window chrome.
- Animated coding activity with edits, commands, waits, diffs, outputs, and syntax-highlighted code.
- Dynamic terminal streams that keep updating so the workspace feels alive during demos and captures.
- Reusable placements that you can export and paste back into the project config.
- Dark mode and light mode support.

## Customize It

Use the configuration guide to change browser content, tabs, themes, placements, and terminal activity:

- [Configuration Guide](./docs/configuration.md)

## Default Experience

Out of the box, the project opens with:

- Chrome in dark mode.
- A Next.js search scene inside Google-style results.
- Six active terminal windows layered over the browser.
- Codex CLI-inspired streams with different speeds, different tasks, and different output patterns.

## Good Fit For

This project is useful if you are building:

- AI developer tool landing pages
- launch screenshots and teaser visuals
- product demo scenes
- presentation backgrounds
- SaaS hero sections
- interactive storytelling for coding agents
- portfolio visuals for AI, terminal, or browser-based tools

## Reuse Window Layouts

Move and resize the windows in the browser, then press:

- `Cmd+C` on macOS
- `Ctrl+C` on Windows or Linux

The current terminal placements are copied in a ready-to-paste config block.

That makes it easy to tune a layout visually, export it, and reuse it later in the project.

## Technical Footer

Run locally:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Framework:
- Next.js
- TypeScript
- Tailwind CSS 4

Key files:
- `components/browser/chrome-browser.tsx`
- `components/browser/google-results-page.tsx`
- `components/terminal/terminal-window.tsx`
- `components/terminal/codex-terminal-content.tsx`
- `components/terminal/terminal-code-line.tsx`
- `components/simulator/terminal-simulator.tsx`

Notes:
- Browser tab icons are local SVG assets in `public/favicons`.
- Terminal streams are capped in memory so the animation can run indefinitely without unbounded growth.
- The default browser content is based on official Next.js documentation and the `vercel/next.js` repository.
