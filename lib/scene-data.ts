import type { SimulatorScene, TerminalVisualStyle, TerminalWindowConfig, WindowPlacement } from "@/lib/simulator-types";
import { terminalActivities } from "@/lib/codex-terminal-mocks";

const startup = {
  version: "v0.118.0",
  model: "gpt-5.4 high",
  directory: "~/web/terminal-simulator",
};

// Toggle terminal look-and-feel here: "default" or "matrix".
const terminalVisualStyle: TerminalVisualStyle = "default";

function terminal(config: TerminalWindowConfig): TerminalWindowConfig {
  return {
    ...config,
    visualStyle: config.visualStyle ?? terminalVisualStyle,
  };
}

export const terminalPlacements = {
  "terminal-a": { top: 7, left: 4, width: 31.29, height: 46.11, zIndex: 2 },
  "terminal-b": { top: 3.97, left: 35.77, width: 31.12, height: 49.37, zIndex: 3 },
  "terminal-c": { top: 1.69, left: 67.89, width: 27.98, height: 46.81, zIndex: 4 },
  "terminal-d": { top: 56.38, left: 3.11, width: 33.4, height: 42.13, zIndex: 2 },
  "terminal-e": { top: 54.06, left: 36.41, width: 34.58, height: 45.94, zIndex: 5 },
  "terminal-f": { top: 51.96, left: 68.31, width: 30.86, height: 46.86, zIndex: 6 },
} satisfies Record<string, WindowPlacement>;

export const defaultScene: SimulatorScene = {
  browser: {
    title: "Next.js Search",
    theme: "dark",
    tabs: [
      { id: "tab-1", title: "critical issues", kind: "google" },
      { id: "tab-2", title: "App Router — Next.js", kind: "docs" },
      { id: "tab-3", title: "terminal-simulator", kind: "generic" },
      { id: "tab-4", title: "vercel/next.js", kind: "github" },
      { id: "tab-5", title: "Codex CLI", kind: "openai" },
      { id: "tab-6", title: "server components", kind: "google" },
      { id: "tab-7", title: "routing patterns", kind: "docs" },
      { id: "tab-8", title: "lint output", kind: "generic" },
      { id: "tab-9", title: "next.js app router", kind: "google", active: true },
      { id: "tab-10", title: "issue tracker", kind: "github" },
    ],
    address: "google.com/search?q=next.js+app+router",
    query: "next.js app router",
    navItems: ["AI Mode", "All", "Images", "News", "Videos", "Forums", "More", "Tools"],
    filters: ["nextjs.org", "app router", "learn", "github", "server components", "installation"],
    stats: "About 83,400,000 results (0.42 seconds)",
    overview: {
      label: "AI Overview",
      text:
        "The Next.js App Router is the file-system router that uses React Server Components, Suspense, and Server Functions. Official learning materials pair the docs with the Learn course for building full-stack applications.",
      bullets: [
        "The official App Router docs were last updated March 25, 2026.",
        "The Learn course teaches App Router by building a dashboard application with routing, data fetching, search, pagination, and authentication.",
        "The main GitHub repository documents Next.js as The React Framework and links directly back to nextjs.org/docs.",
      ],
      source: "nextjs.org and github.com/vercel/next.js",
    },
    sidePanel: [
      {
        title: "Next.js Docs: App Router",
        description: "Official docs covering installation, layouts, navigation, server and client components, and App Router conventions.",
      },
      {
        title: "Learn Next.js",
        description: "Interactive official course that teaches App Router by building a full-stack dashboard app.",
      },
    ],
    results: [
      {
        title: "Next.js Docs: App Router | Next.js",
        url: "https://nextjs.org/docs/app",
        breadcrumb: "nextjs.org › docs › app",
        snippet:
          "Official documentation for the App Router. It covers installation, project structure, layouts and pages, linking, navigation, and server and client components.",
        sitelinks: [
          {
            title: "Installation",
            snippet: "Create a new Next.js application with create-next-app and set up TypeScript and ESLint.",
          },
          {
            title: "Project Structure",
            snippet: "Learn folder and file conventions for organizing an App Router project.",
          },
        ],
      },
      {
        title: "App Router | Next.js",
        url: "https://nextjs.org/learn/dashboard-app",
        breadcrumb: "nextjs.org › learn › dashboard-app",
        snippet:
          "The official App Router course teaches Next.js by building a financial dashboard with authentication, search, pagination, and data mutations.",
      },
      {
        title: "Learn Next.js | Next.js by Vercel",
        url: "https://nextjs.org/learn",
        breadcrumb: "nextjs.org › learn",
        snippet:
          "Start building with Next.js through guided courses, including the App Router foundations track and React foundations.",
      },
      {
        title: "GitHub - vercel/next.js: The React Framework",
        url: "https://github.com/vercel/next.js",
        breadcrumb: "github.com › vercel › next.js",
        snippet:
          "The main Next.js repository describes the framework, links to documentation, and lists release activity for recent versions.",
      },
      {
        title: "App Router: Getting Started | Next.js",
        url: "https://nextjs.org/learn/dashboard-app/getting-started",
        breadcrumb: "nextjs.org › learn › dashboard-app › getting-started",
        snippet:
          "Start Chapter 1 of the official course and create a new Next.js application using the dashboard starter example.",
      },
    ],
    relatedSearches: [
      "next.js app router tutorial",
      "next.js server components",
      "next.js learn dashboard app",
      "vercel next.js github",
    ],
  },
  terminals: [
    terminal({
      id: "terminal-a",
      appName: "codex",
      title: "terminal-simulator — codex • node ~/.nvm/versions/node/v24.11.1/bin/codex --model gpt-5.4-high",
      theme: "dark",
      placement: terminalPlacements["terminal-a"],
      startup,
      tip: "Tip: New Use /fast to enable our fastest inference at 2X plan usage.",
      prompt: "Audit the browser shell and compare spacing against Chrome.",
      footer: "gpt-5.4 high · 100% left · ~/web/terminal-simulator",
      activity: terminalActivities["terminal-a"],
    }),
    terminal({
      id: "terminal-b",
      appName: "codex",
      title: "terminal-simulator — codex • node ~/.nvm/versions/node/v24.11.1/bin/codex --sandbox danger-full-access",
      theme: "dark",
      placement: terminalPlacements["terminal-b"],
      startup,
      tip: "Tip: Use /rename to rename your threads for easier thread resuming.",
      prompt: "Explain how the App Router docs are organized.",
      footer: "gpt-5.4 high · 100% left · ~/web/terminal-simulator",
      activity: terminalActivities["terminal-b"],
    }),
    terminal({
      id: "terminal-c",
      appName: "codex",
      title: "terminal-simulator — codex • node ~/.nvm/versions/node/v24.11.1/bin/codex README pass",
      theme: "dark",
      placement: terminalPlacements["terminal-c"],
      startup,
      tip: "Tip: Use /model to switch models without leaving the session.",
      prompt: "Update README with the new browser and drag model.",
      footer: "gpt-5.4 high · 100% left · ~/web/terminal-simulator",
      activity: terminalActivities["terminal-c"],
    }),
    terminal({
      id: "terminal-d",
      appName: "codex",
      title: "terminal-simulator — codex • node ~/.nvm/versions/node/v24.11.1/bin/codex config refactor",
      theme: "dark",
      placement: terminalPlacements["terminal-d"],
      startup,
      tip: "Tip: Press Esc to interrupt long-running startup tasks.",
      prompt: "Refactor the scene config into smaller browser sections.",
      footer: "gpt-5.4 high · 100% left · ~/web/terminal-simulator",
      activity: terminalActivities["terminal-d"],
    }),
    terminal({
      id: "terminal-e",
      appName: "codex",
      title: "terminal-simulator — codex • node ~/.nvm/versions/node/v24.11.1/bin/codex adaptive stream",
      theme: "dark",
      placement: terminalPlacements["terminal-e"],
      startup,
      tip: "Tip: New Use /fast to enable our fastest inference at 2X plan usage.",
      prompt: "Make terminal content adaptive to window width.",
      footer: "gpt-5.4 high · 100% left · ~/web/terminal-simulator",
      activity: terminalActivities["terminal-e"],
    }),
    terminal({
      id: "terminal-f",
      appName: "codex",
      title: "terminal-simulator — codex • node ~/.nvm/versions/node/v24.11.1/bin/codex drag shell",
      theme: "dark",
      placement: terminalPlacements["terminal-f"],
      startup,
      tip: "Tip: Use /init to create a CLAUDE.md file with instructions for Codex.",
      prompt: "Search the repo for drag handle regressions.",
      footer: "gpt-5.4 high · 99% left · ~/web/terminal-simulator",
      activity: terminalActivities["terminal-f"],
    }),
  ],
};
