export type ThemeMode = "dark" | "light";
export type TerminalVisualStyle = "default" | "matrix";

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

export type BrowserTabConfig = {
  id: string;
  title: string;
  active?: boolean;
  kind?: "google" | "docs" | "github" | "openai" | "generic";
};

export type BrowserWindowConfig = {
  title: string;
  theme: ThemeMode;
  tabs: BrowserTabConfig[];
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

export type TerminalInlineTone =
  | "plain"
  | "muted"
  | "info"
  | "success"
  | "danger"
  | "command"
  | "flag"
  | "path"
  | "accent"
  | "string"
  | "number";

export type TerminalInlineToken = {
  text: string;
  tone?: TerminalInlineTone;
};

export type TerminalMarkerTone = "muted" | "success" | "neutral";

export type TerminalLogTextTone = "default" | "muted" | "success" | "danger" | "info";

export type TerminalDiffLine = {
  kind: "context" | "add" | "remove";
  before?: string;
  after?: string;
  text: string;
};

export type TerminalLogChild =
  | {
      type: "tree";
      tokens: TerminalInlineToken[];
    }
  | {
      type: "code";
      language?: string;
      lines: string[];
      collapsedLines?: number;
    }
  | {
      type: "output";
      lines: string[];
      tone?: TerminalLogTextTone;
    }
  | {
      type: "diff";
      lines: TerminalDiffLine[];
    };

export type TerminalLogEntry =
  | {
      type: "narrative";
      text: string;
      tone?: TerminalLogTextTone;
      speedMultiplier?: number;
    }
  | {
      type: "divider";
      speedMultiplier?: number;
    }
  | {
      type: "action";
      label: "Ran" | "Edited" | "Explored" | "Read" | "Waited";
      marker?: TerminalMarkerTone;
      tokens?: TerminalInlineToken[];
      tone?: TerminalLogTextTone;
      speedMultiplier?: number;
      children?: TerminalLogChild[];
    };

export type TerminalActivityConfig = {
  speed: number;
  actionSpeedPattern?: number[];
  narrativeSpeedPattern?: number[];
  codeSpeedPattern?: number[];
  outputSpeedPattern?: number[];
  items: TerminalLogEntry[];
};

export type TerminalWindowConfig = {
  id: string;
  title: string;
  appName: string;
  theme: ThemeMode;
  visualStyle?: TerminalVisualStyle;
  placement: WindowPlacement;
  startup: CodexStartupCard;
  tip: string;
  statusLine?: string;
  prompt: string;
  footer: string;
  activity: TerminalActivityConfig;
};

export type SimulatorScene = {
  browser: BrowserWindowConfig;
  terminals: TerminalWindowConfig[];
};
