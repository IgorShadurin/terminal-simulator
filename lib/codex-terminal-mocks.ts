import type { TerminalActivityConfig, TerminalInlineToken } from "@/lib/simulator-types";

const t = (text: string, tone?: TerminalInlineToken["tone"]): TerminalInlineToken => ({ text, tone });

export const terminalActivities: Record<string, TerminalActivityConfig> = {
  "terminal-a": {
    speed: 260,
    actionSpeedPattern: [0.46, 0.34, 0.28, 0.4],
    narrativeSpeedPattern: [0.84, 0.62, 0.52],
    codeSpeedPattern: [0.3, 0.22, 0.18, 0.26],
    outputSpeedPattern: [0.42, 0.3, 0.24],
    items: [
      {
        type: "narrative",
        text: "Tightening the Chrome shell first. I want the toolbar, tab widths, and active-tab shape to land closer to desktop Chrome before I touch the Google content.",
      },
      {
        type: "action",
        label: "Explored",
        marker: "muted",
        children: [
          { type: "tree", tokens: [t("Read", "info"), t(" components/browser/chrome-browser.tsx")] },
        ],
      },
      {
        type: "action",
        label: "Ran",
        marker: "success",
        tokens: [
          t("sed", "command"),
          t(" -n ", "flag"),
          t("'1,240p'", "string"),
          t(" components/browser/chrome-browser.tsx", "path"),
        ],
        children: [
          {
            type: "code",
            language: "tsx",
            lines: [
              "const activeTab = browser.tabs.find((tab) => tab.active) ?? browser.tabs[0];",
              "<div className=\"flex h-[34px] items-end gap-[2px] px-2\">",
              "  {browser.tabs.map((tab) => <ChromeTab key={tab.id} tab={tab} />)}",
            ],
            collapsedLines: 8,
          },
        ],
      },
      { type: "divider" },
      {
        type: "narrative",
        text: "The tab strip is still too airy. Pulling the active tab in a little, shrinking the close affordance, and flattening the top bar so it reads like Chrome instead of a card.",
      },
      {
        type: "action",
        label: "Edited",
        marker: "muted",
        tokens: [t("components/browser/chrome-browser.tsx "), t("(+18 ", "success"), t("-12)", "danger")],
        children: [
          {
            type: "diff",
            lines: [
              { kind: "context", before: "88", after: "88", text: "  <div className=\"flex items-end px-2\">" },
              { kind: "remove", before: "89", text: "    <div className=\"rounded-t-[14px] bg-[#1f2329] px-4 py-2 shadow-sm\">" },
              { kind: "add", after: "89", text: "    <div className=\"rounded-t-[10px] bg-[#2d3136] px-3 py-[7px]\">" },
              { kind: "remove", before: "90", text: "      <span className=\"mr-2 text-[12px]\">{tab.title}</span>" },
              { kind: "add", after: "90", text: "      <span className=\"mr-1.5 text-[11px] font-medium\">{tab.title}</span>" },
            ],
          },
        ],
      },
      {
        type: "action",
        label: "Ran",
        marker: "success",
        tokens: [t("npm", "command"), t(" run ", "plain"), t("lint", "accent"), t(" -- components/browser/chrome-browser.tsx", "path")],
        children: [{ type: "output", tone: "muted", lines: ["└ No ESLint warnings or errors"] }],
      },
      {
        type: "action",
        label: "Waited",
        marker: "neutral",
        tokens: [t(" for background terminal")],
      },
    ],
  },
  "terminal-b": {
    speed: 280,
    actionSpeedPattern: [0.48, 0.36, 0.3, 0.42],
    narrativeSpeedPattern: [0.86, 0.64, 0.5],
    codeSpeedPattern: [0.28, 0.22, 0.18, 0.24],
    outputSpeedPattern: [0.4, 0.3, 0.24],
    items: [
      {
        type: "narrative",
        text: "Summarizing the App Router material. I need the docs structure, the Learn course split, and the main repository reference so the answer reads grounded instead of generic.",
      },
      {
        type: "action",
        label: "Ran",
        marker: "success",
        tokens: [
          t("rg", "command"),
          t(" -n ", "flag"),
          t("\"App Router|Learn Next.js\"", "string"),
          t(" notes/nextjs-sources.md", "path"),
        ],
        children: [
          {
            type: "output",
            tone: "muted",
            lines: [
              "└ 14:App Router docs cover setup, file conventions, routing, rendering, and data fetching.",
              "└ 22:Learn Next.js teaches App Router by building a dashboard with auth, search, and pagination.",
            ],
          },
        ],
      },
      {
        type: "action",
        label: "Explored",
        marker: "muted",
        children: [{ type: "tree", tokens: [t("Read", "info"), t(" notes/nextjs-sources.md")] }],
      },
      { type: "divider" },
      {
        type: "narrative",
        text: "The answer should separate reference docs from the guided course. Drafting a short response with that split and keeping the repository mention at the end.",
      },
      {
        type: "action",
        label: "Ran",
        marker: "success",
        tokens: [t("cat", "command"), t(" <<'MD'", "string"), t(" > /tmp/app-router-answer.md", "path")],
        children: [
          {
            type: "code",
            language: "md",
            lines: [
              "The App Router docs are structured from setup into file conventions, routing, rendering, and data work.",
              "The Learn course is separate and teaches the same model by building a dashboard with search, pagination, and auth.",
              "Use the docs as the API reference and the Learn course as the guided implementation path.",
            ],
          },
        ],
      },
      {
        type: "action",
        label: "Waited",
        marker: "neutral",
        tokens: [t(" for background terminal")],
      },
      {
        type: "action",
        label: "Ran",
        marker: "success",
        tokens: [t("wc", "command"), t(" -l ", "flag"), t("/tmp/app-router-answer.md", "path")],
        children: [{ type: "output", tone: "muted", lines: ["└ 3 /tmp/app-router-answer.md"] }],
      },
    ],
  },
  "terminal-c": {
    speed: 240,
    actionSpeedPattern: [0.42, 0.32, 0.24, 0.36],
    narrativeSpeedPattern: [0.8, 0.58, 0.46],
    codeSpeedPattern: [0.26, 0.2, 0.16, 0.22],
    outputSpeedPattern: [0.36, 0.28, 0.22],
    items: [
      {
        type: "narrative",
        text: "README is behind the implementation now. Rewriting the terminal section so it describes code-only configuration, exported placements, and the Codex-style action log stream.",
      },
      {
        type: "action",
        label: "Explored",
        marker: "muted",
        children: [{ type: "tree", tokens: [t("Read", "info"), t(" README.md")] }],
      },
      {
        type: "action",
        label: "Edited",
        marker: "muted",
        tokens: [t("README.md "), t("(+21 ", "success"), t("-16)", "danger")],
        children: [
          {
            type: "diff",
            lines: [
              { kind: "remove", before: "7", text: "- Codex CLI-inspired terminal windows with dark Terminal-style visuals" },
              { kind: "add", after: "7", text: "+ Codex CLI-inspired terminal windows with a light Terminal-style action log" },
              { kind: "context", before: "60", after: "60", text: "  activity.speed" },
              { kind: "remove", before: "61", text: "- activity.status / activity.steps / activity.preview" },
              { kind: "add", after: "61", text: "+ activity.items is an ordered Codex log made of narratives, action rows, outputs, code blocks, and diff hunks" },
            ],
          },
        ],
      },
      {
        type: "action",
        label: "Ran",
        marker: "success",
        tokens: [t("sed", "command"), t(" -n ", "flag"), t("'1,220p'", "string"), t(" README.md", "path")],
        children: [
          {
            type: "code",
            language: "md",
            lines: [
              "### Terminal activity stream",
              "`activity.items` defines the mocked Codex log in the exact order it appears.",
              "Use `narrative`, `action`, `divider`, `code`, `output`, and `diff` entries to shape the stream.",
            ],
          },
        ],
      },
      {
        type: "action",
        label: "Waited",
        marker: "neutral",
        tokens: [t(" for background terminal")],
      },
    ],
  },
  "terminal-d": {
    speed: 300,
    actionSpeedPattern: [0.5, 0.38, 0.32, 0.44],
    narrativeSpeedPattern: [0.9, 0.68, 0.54],
    codeSpeedPattern: [0.32, 0.24, 0.18, 0.28],
    outputSpeedPattern: [0.42, 0.34, 0.26],
    items: [
      {
        type: "narrative",
        text: "Breaking the config into more realistic Codex log data. The old status-step-preview shape is too abstract, so I’m moving the terminal scenes to explicit action entries.",
      },
      {
        type: "action",
        label: "Explored",
        marker: "muted",
        children: [{ type: "tree", tokens: [t("Read", "info"), t(" lib/scene-data.ts")] }],
      },
      {
        type: "action",
        label: "Edited",
        marker: "muted",
        tokens: [t("lib/simulator-types.ts "), t("(+57 ", "success"), t("-19)", "danger")],
        children: [
          {
            type: "diff",
            lines: [
              { kind: "remove", before: "70", text: "export type TerminalActivityEntry = { label: string; tone?: ... }" },
              { kind: "add", after: "70", text: "export type TerminalLogEntry = { type: 'narrative' | 'divider' | 'action'; ... }" },
              { kind: "add", after: "71", text: "export type TerminalLogChild = { type: 'tree' | 'code' | 'output' | 'diff'; ... }" },
              { kind: "add", after: "72", text: "export type TerminalInlineToken = { text: string; tone?: TerminalInlineTone }" },
            ],
          },
        ],
      },
      { type: "divider" },
      {
        type: "narrative",
        text: "Now wiring the scene data to those new types so each window can render different operations and different file changes without repeating the same fake feed.",
      },
      {
        type: "action",
        label: "Edited",
        marker: "muted",
        tokens: [t("lib/scene-data.ts "), t("(+44 ", "success"), t("-79)", "danger")],
        children: [
          {
            type: "diff",
            lines: [
              { kind: "remove", before: "132", text: "status: 'Applying browser-shell refinements'," },
              { kind: "remove", before: "133", text: "steps: [{ label: 'Reading...', tone: 'muted' }]," },
              { kind: "add", after: "132", text: "activity: terminalActivities['terminal-a']," },
              { kind: "add", after: "133", text: "theme: 'light'," },
            ],
          },
        ],
      },
      {
        type: "action",
        label: "Waited",
        marker: "neutral",
        tokens: [t(" for background terminal")],
      },
    ],
  },
  "terminal-e": {
    speed: 220,
    actionSpeedPattern: [0.4, 0.3, 0.22, 0.34],
    narrativeSpeedPattern: [0.78, 0.56, 0.44],
    codeSpeedPattern: [0.24, 0.18, 0.14, 0.2],
    outputSpeedPattern: [0.34, 0.26, 0.2],
    items: [
      {
        type: "narrative",
        text: "The small windows still hide too much work. Reworking the stream so the log itself scrolls and keeps the newest action visible instead of pinning a static footer.",
      },
      {
        type: "action",
        label: "Ran",
        marker: "success",
        tokens: [t("rg", "command"), t(" -n ", "flag"), t("\"scrollTop|maxItems|density\"", "string"), t(" components/terminal/codex-terminal-content.tsx", "path")],
        children: [
          {
            type: "output",
            tone: "muted",
            lines: [
              "└ 38:const maxItems = micro ? 22 : compact ? 30 : roomy ? 64 : 44;",
              "└ 201:element.scrollTop = element.scrollHeight;",
            ],
          },
        ],
      },
      {
        type: "action",
        label: "Edited",
        marker: "muted",
        tokens: [t("components/terminal/codex-terminal-content.tsx "), t("(+96 ", "success"), t("-84)", "danger")],
        children: [
          {
            type: "diff",
            lines: [
              { kind: "remove", before: "112", text: "const [streamItems, setStreamItems] = useState<StreamItem[]>(() => makeInitialStream(terminal));" },
              { kind: "add", after: "112", text: "const [visibleItems, setVisibleItems] = useState<RenderedStreamItem[]>([]);" },
              { kind: "remove", before: "198", text: "<div className=\"space-y-3\">" },
              { kind: "add", after: "198", text: "<div className=\"space-y-[10px]\">" },
              { kind: "add", after: "199", text: "  // Stream Codex action rows and keep the newest rows pinned into view." },
            ],
          },
        ],
      },
      {
        type: "action",
        label: "Ran",
        marker: "success",
        tokens: [t("npm", "command"), t(" run ", "plain"), t("build", "accent")],
        children: [{ type: "output", tone: "muted", lines: ["└ Compiled successfully in 1.4s"] }],
      },
      {
        type: "action",
        label: "Waited",
        marker: "neutral",
        tokens: [t(" for background terminal")],
      },
    ],
  },
  "terminal-f": {
    speed: 320,
    actionSpeedPattern: [0.54, 0.42, 0.34, 0.46],
    narrativeSpeedPattern: [0.88, 0.66, 0.52],
    codeSpeedPattern: [0.34, 0.26, 0.2, 0.28],
    outputSpeedPattern: [0.44, 0.34, 0.28],
    items: [
      {
        type: "narrative",
        text: "Checking the drag and resize shell. The handles work, but I want the title bar to stay centered and the southeast grip to remain visible without looking custom.",
      },
      {
        type: "action",
        label: "Explored",
        marker: "muted",
        children: [{ type: "tree", tokens: [t("Read", "info"), t(" components/terminal/terminal-window.tsx")] }],
      },
      {
        type: "action",
        label: "Ran",
        marker: "success",
        tokens: [t("rg", "command"), t(" -n ", "flag"), t("\"startDrag|startResize|TrafficLights\"", "string"), t(" components/terminal/terminal-window.tsx", "path")],
        children: [
          {
            type: "output",
            tone: "muted",
            lines: [
              "└ 62:const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {",
              "└ 98:const startResize = (direction: ResizeDirection) => (event: ReactPointerEvent<HTMLDivElement>) => {",
            ],
          },
        ],
      },
      { type: "divider" },
      {
        type: "narrative",
        text: "The title needs to remain centered independently from the traffic lights. Tightening the header spacing and keeping the grip faint so it reads like the native resize affordance.",
      },
      {
        type: "action",
        label: "Edited",
        marker: "muted",
        tokens: [t("components/terminal/terminal-window.tsx "), t("(+14 ", "success"), t("-9)", "danger")],
        children: [
          {
            type: "diff",
            lines: [
              { kind: "remove", before: "156", text: "<div className=\"max-w-[calc(100%-88px)] truncate text-center font-medium\">" },
              { kind: "add", after: "156", text: "<div className=\"max-w-[calc(100%-96px)] truncate text-center font-semibold tracking-[-0.01em]\">" },
              { kind: "remove", before: "169", text: "<span className=\"h-px w-2.5 bg-white/40\" />" },
              { kind: "add", after: "169", text: "<span className=\"h-px w-2.5 bg-black/28\" />" },
            ],
          },
        ],
      },
      {
        type: "action",
        label: "Waited",
        marker: "neutral",
        tokens: [t(" for background terminal")],
      },
    ],
  },
};
