import type { SimulatorScene } from "@/lib/simulator-types";

const startup = {
  version: "v0.118.0",
  model: "gpt-5.4 high",
  directory: "~/web/terminal-simulator",
};

export const defaultScene: SimulatorScene = {
  browser: {
    title: "Next.js Search",
    theme: "dark",
    activeTabTitle: "next.js app router - Google Search",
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
    {
      id: "terminal-a",
      appName: "codex",
      title: "test — terminal-simulator — codex",
      theme: "dark",
      placement: { top: 6, left: 4, width: 30, height: 24, zIndex: 2 },
      startup,
      tip: "Tip: New Use /fast to enable our fastest inference at 2X plan usage.",
      prompt: "Audit the browser shell and compare spacing against Chrome.",
      footer: "gpt-5.4 high · 100% left · ~/web/terminal-simulator",
    },
    {
      id: "terminal-b",
      appName: "codex",
      title: "test — terminal-simulator — codex",
      theme: "dark",
      placement: { top: 8, left: 39, width: 27, height: 22, zIndex: 3 },
      startup,
      tip: "Tip: Use /rename to rename your threads for easier thread resuming.",
      statusLine: "• Booting MCP server: chrome-devtools (0s • esc to interrupt)",
      prompt: "Explain how the App Router docs are organized.",
      footer: "gpt-5.4 high · 100% left · ~/web/terminal-simulator",
    },
    {
      id: "terminal-c",
      appName: "codex",
      title: "test — terminal-simulator — codex",
      theme: "dark",
      placement: { top: 11, left: 72, width: 22, height: 18, zIndex: 4 },
      startup,
      tip: "Tip: Use /model to switch models without leaving the session.",
      prompt: "Update README with the new browser and drag model.",
      footer: "gpt-5.4 high · 100% left · ~/web/terminal-simulator",
    },
    {
      id: "terminal-d",
      appName: "codex",
      title: "test — terminal-simulator — codex",
      theme: "dark",
      placement: { top: 55, left: 8, width: 24, height: 16, zIndex: 2 },
      startup,
      tip: "Tip: Press Esc to interrupt long-running startup tasks.",
      prompt: "Refactor the scene config into smaller browser sections.",
      footer: "gpt-5.4 high · 100% left · ~/web/terminal-simulator",
    },
    {
      id: "terminal-e",
      appName: "codex",
      title: "test — terminal-simulator — codex",
      theme: "dark",
      placement: { top: 43, left: 43, width: 29, height: 19, zIndex: 5 },
      startup,
      tip: "Tip: New Use /fast to enable our fastest inference at 2X plan usage.",
      statusLine: "• Starting MCP servers (1/2): chrome-devtools (1s • esc to interrupt)",
      prompt: "Make terminal content adaptive to window width.",
      footer: "gpt-5.4 high · 100% left · ~/web/terminal-simulator",
    },
    {
      id: "terminal-f",
      appName: "codex",
      title: "test — terminal-simulator — codex",
      theme: "dark",
      placement: { top: 66, left: 78, width: 18, height: 15, zIndex: 6 },
      startup,
      tip: "Tip: Use /init to create a CLAUDE.md file with instructions for Codex.",
      prompt: "Search the repo for drag handle regressions.",
      footer: "gpt-5.4 high · 99% left · ~/web/terminal-simulator",
    },
  ],
};
