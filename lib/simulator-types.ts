export type ThemeMode = "dark" | "light";

export type WindowPlacement = {
  top: number;
  left: number;
  width: number;
  height: number;
  zIndex: number;
};

export type SearchResult = {
  title: string;
  url: string;
  breadcrumb: string;
  snippet: string;
  sitelinks?: Array<{
    title: string;
    snippet: string;
  }>;
};

export type BrowserWindowConfig = {
  title: string;
  theme: ThemeMode;
  activeTabTitle: string;
  address: string;
  query: string;
  navItems: string[];
  filters: string[];
  stats: string;
  overview: {
    label: string;
    text: string;
    bullets: string[];
    source: string;
  };
  sidePanel: Array<{
    title: string;
    description: string;
  }>;
  results: SearchResult[];
  relatedSearches: string[];
};

export type CodexStartupCard = {
  version: string;
  model: string;
  directory: string;
};

export type TerminalWindowConfig = {
  id: string;
  title: string;
  appName: string;
  theme: ThemeMode;
  placement: WindowPlacement;
  startup: CodexStartupCard;
  tip: string;
  statusLine?: string;
  prompt: string;
  footer: string;
};

export type SimulatorScene = {
  browser: BrowserWindowConfig;
  terminals: TerminalWindowConfig[];
};
