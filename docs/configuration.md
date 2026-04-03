# Configuration

All scene customization is code-only.

Main files:
- `lib/scene-data.ts`
- `lib/simulator-types.ts`
- `lib/codex-terminal-mocks.ts`

## Browser Scene

The browser layer is defined in `defaultScene.browser` inside `lib/scene-data.ts`.

You can configure:
- theme
- tab count
- tab titles
- active tab
- address bar text
- search query
- navigation items
- filter chips
- results stats
- overview block
- side panel cards
- search results
- related searches

## Terminal Windows

The terminal stack is defined in `defaultScene.terminals` inside `lib/scene-data.ts`.

You can configure:
- terminal title
- app name
- theme
- placement
- prompt text
- footer text
- activity stream
- speed patterns

## Placements

Reusable placements live in `terminalPlacements` inside `lib/scene-data.ts`.

Each placement uses percentages:
- `top`
- `left`
- `width`
- `height`
- `zIndex`

## Copy Current Layout

Move and resize windows in the browser, then press:
- `Cmd+C` on macOS
- `Ctrl+C` on Windows or Linux

The app copies a ready-to-paste `terminalPlacements` export to the clipboard.

## Terminal Activity Streams

The animated CLI output is defined in `lib/codex-terminal-mocks.ts`.

Each terminal uses an ordered activity list made from:
- `narrative`
- `divider`
- `action`

Action children support:
- `tree`
- `code`
- `output`
- `diff`

## Speed Control

Each terminal can have independent pacing with:
- `speed`
- `actionSpeedPattern`
- `narrativeSpeedPattern`
- `codeSpeedPattern`
- `outputSpeedPattern`

## Themes

Browser and terminal themes support:
- `dark`
- `light`

The current default scene uses dark mode.

## Notes

- Terminal streams are capped in memory so the animation can run indefinitely without unbounded growth.
- Browser tab icons are local SVG assets in `public/favicons`.
- The default browser content is based on official Next.js documentation and the `vercel/next.js` repository.
