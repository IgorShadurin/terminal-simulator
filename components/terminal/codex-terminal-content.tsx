"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import type {
  TerminalActivityConfig,
  TerminalDiffLine,
  TerminalInlineToken,
  TerminalLogTextTone,
  TerminalMarkerTone,
  TerminalVisualStyle,
  TerminalWindowConfig,
} from "@/lib/simulator-types";
import { cn } from "@/lib/utils";
import { TerminalCodeLine } from "@/components/terminal/terminal-code-line";

type TerminalDensity = "micro" | "compact" | "regular" | "roomy";

type RenderSpeedKind = "action" | "narrative" | "code" | "output";

type RenderedStreamItem =
  | {
      id: string;
      type: "narrative";
      text: string;
      tone?: TerminalLogTextTone;
      speedKind: RenderSpeedKind;
      speedMultiplier?: number;
    }
  | {
      id: string;
      type: "divider";
      speedKind: RenderSpeedKind;
      speedMultiplier?: number;
    }
  | {
      id: string;
      type: "action";
      label: string;
      marker: TerminalMarkerTone;
      tokens: TerminalInlineToken[];
      tone?: TerminalLogTextTone;
      speedKind: RenderSpeedKind;
      speedMultiplier?: number;
    }
  | {
      id: string;
      type: "tree";
      tokens: TerminalInlineToken[];
      speedKind: RenderSpeedKind;
      speedMultiplier?: number;
    }
  | {
      id: string;
      type: "code";
      text: string;
      language?: string;
      speedKind: RenderSpeedKind;
      speedMultiplier?: number;
    }
  | {
      id: string;
      type: "collapsed";
      text: string;
      speedKind: RenderSpeedKind;
      speedMultiplier?: number;
    }
  | {
      id: string;
      type: "output";
      text: string;
      tone?: TerminalLogTextTone;
      speedKind: RenderSpeedKind;
      speedMultiplier?: number;
    }
  | {
      id: string;
      type: "diff";
      line: TerminalDiffLine;
      speedKind: RenderSpeedKind;
      speedMultiplier?: number;
    };

type CodexTerminalContentProps = {
  terminal: TerminalWindowConfig;
  density: TerminalDensity;
};

const MAX_STREAM_CACHE = 250;

function flattenActivity(activity: TerminalActivityConfig, id: string): RenderedStreamItem[] {
  const items: RenderedStreamItem[] = [];
  let sequence = 0;

  activity.items.forEach((entry) => {
    const speedMultiplier = entry.speedMultiplier;

    if (entry.type === "divider") {
      items.push({
        id: `${id}-divider-${sequence++}`,
        type: "divider",
        speedKind: "action",
        speedMultiplier,
      });
      return;
    }

    if (entry.type === "narrative") {
      items.push({
        id: `${id}-narrative-${sequence++}`,
        type: "narrative",
        text: entry.text,
        tone: entry.tone,
        speedKind: "narrative",
        speedMultiplier,
      });
      return;
    }

    items.push({
      id: `${id}-action-${sequence++}`,
      type: "action",
      label: entry.label,
      marker: entry.marker ?? (entry.label === "Ran" ? "success" : entry.label === "Waited" ? "neutral" : "muted"),
      tokens: entry.tokens ?? [],
      tone: entry.tone,
      speedKind: "action",
      speedMultiplier,
    });

    entry.children?.forEach((child) => {
      if (child.type === "tree") {
        items.push({
          id: `${id}-tree-${sequence++}`,
          type: "tree",
          tokens: child.tokens,
          speedKind: "output",
          speedMultiplier,
        });
        return;
      }

      if (child.type === "code") {
        child.lines.forEach((line) => {
          items.push({
            id: `${id}-code-${sequence++}`,
            type: "code",
            text: line,
            language: child.language,
            speedKind: "code",
            speedMultiplier,
          });
        });

        if (child.collapsedLines) {
          items.push({
            id: `${id}-collapsed-${sequence++}`,
            type: "collapsed",
            text: `… +${child.collapsedLines} lines`,
            speedKind: "output",
            speedMultiplier,
          });
        }

        return;
      }

      if (child.type === "output") {
        child.lines.forEach((line) => {
          items.push({
            id: `${id}-output-${sequence++}`,
            type: "output",
            text: line,
            tone: child.tone,
            speedKind: "output",
            speedMultiplier,
          });
        });
        return;
      }

      child.lines.forEach((line) => {
        items.push({
          id: `${id}-diff-${sequence++}`,
          type: "diff",
          line,
          speedKind: "code",
          speedMultiplier,
        });
      });
    });
  });

  return items;
}

function textToneClass(tone: TerminalLogTextTone | undefined, isDark: boolean, style: TerminalVisualStyle) {
  if (style === "matrix") {
    switch (tone) {
      case "muted":
        return "text-[#55a968]";
      case "success":
        return "text-[#7cff96]";
      case "danger":
        return "text-[#34b54f]";
      case "info":
        return "text-[#63db7b]";
      default:
        return "text-[#8effa7]";
    }
  }

  switch (tone) {
    case "muted":
      return isDark ? "text-[#aeb7c6]" : "text-[#90959e]";
    case "success":
      return isDark ? "text-[#9ee6b0]" : "text-[#2f9b50]";
    case "danger":
      return isDark ? "text-[#ff9d9d]" : "text-[#d25555]";
    case "info":
      return isDark ? "text-[#8fd3ff]" : "text-[#53aec7]";
    default:
      return isDark ? "text-[#e5e7eb]" : "text-[#303235]";
  }
}

function inlineTokenClass(tone: TerminalInlineToken["tone"] | undefined, isDark: boolean, style: TerminalVisualStyle) {
  if (style === "matrix") {
    switch (tone) {
      case "muted":
        return "text-[#4f9f62]";
      case "info":
        return "text-[#66e07d]";
      case "success":
        return "text-[#74f08d]";
      case "danger":
        return "text-[#3cb956]";
      case "command":
        return "text-[#87ffa4]";
      case "flag":
        return "text-[#5fe178]";
      case "path":
        return "text-[#7cf797]";
      case "accent":
        return "text-[#99ffaf]";
      case "string":
        return "text-[#51d86b]";
      case "number":
        return "text-[#6ee889]";
      default:
        return "text-[#8effa7]";
    }
  }

  switch (tone) {
    case "muted":
      return isDark ? "text-[#aeb7c6]" : "text-[#9aa0a6]";
    case "info":
      return isDark ? "text-[#7dd3fc]" : "text-[#53aec7]";
    case "success":
      return isDark ? "text-[#9ee6b0]" : "text-[#3da758]";
    case "danger":
      return isDark ? "text-[#ff9d9d]" : "text-[#de5b53]";
    case "command":
      return isDark ? "text-[#7fb3ff]" : "text-[#4f7cff]";
    case "flag":
      return isDark ? "text-[#ff9d9d]" : "text-[#ea6b66]";
    case "path":
      return isDark ? "text-[#7dd3fc]" : "text-[#53aec7]";
    case "accent":
      return isDark ? "text-[#c4b5fd]" : "text-[#8c63ff]";
    case "string":
      return isDark ? "text-[#c3e88d]" : "text-[#3da758]";
    case "number":
      return isDark ? "text-[#f7c66b]" : "text-[#b7791f]";
    default:
      return isDark ? "text-[#e5e7eb]" : "text-[#4a4d52]";
  }
}

function markerClass(marker: TerminalMarkerTone, isDark: boolean, style: TerminalVisualStyle) {
  if (style === "matrix") {
    switch (marker) {
      case "success":
        return "bg-[#70f08a]";
      case "neutral":
        return "bg-[#6bc983]";
      default:
        return "bg-[#3d9f57]";
    }
  }

  switch (marker) {
    case "success":
      return "bg-[#44b244]";
    case "neutral":
      return isDark ? "bg-[#e5e7eb]" : "bg-[#202124]";
    default:
      return isDark ? "bg-[#bfc5cf]" : "bg-[#b8bcc2]";
  }
}

function diffBackground(line: TerminalDiffLine, isDark: boolean, style: TerminalVisualStyle) {
  if (style === "matrix") {
    if (line.kind === "add") return "bg-[#0f2a16]";
    if (line.kind === "remove") return "bg-[#0b1b10]";
    return "bg-transparent";
  }

  if (line.kind === "add") return isDark ? "bg-[#123422]" : "bg-[#e6f6e8]";
  if (line.kind === "remove") return isDark ? "bg-[#3a1f22]" : "bg-[#f9e3e1]";
  return isDark ? "bg-white/0" : "bg-transparent";
}

export function CodexTerminalContent({ terminal, density }: CodexTerminalContentProps) {
  const isDark = terminal.theme === "dark";
  const visualStyle = terminal.visualStyle ?? "default";
  const isMatrix = visualStyle === "matrix";
  const streamRef = useRef<HTMLDivElement | null>(null);
  const nextIndexRef = useRef(0);
  const cycleRef = useRef(0);
  const emissionRef = useRef(0);
  const [streamItems, setStreamItems] = useState<RenderedStreamItem[]>([]);
  const flattened = useMemo(() => flattenActivity(terminal.activity, terminal.id), [terminal.activity, terminal.id]);

  useEffect(() => {
    if (flattened.length === 0) return;

    nextIndexRef.current = 0;
    cycleRef.current = 0;

    let cancelled = false;
    let timeout: number | undefined;

    const scheduleNext = () => {
      if (cancelled) return;

      const itemIndex = nextIndexRef.current;
      const item = flattened[itemIndex];
      const base = terminal.activity.speed * (item.speedMultiplier ?? 1);
      const pattern =
        item.speedKind === "code"
          ? terminal.activity.codeSpeedPattern ?? [0.28, 0.2, 0.16, 0.24]
          : item.speedKind === "narrative"
            ? terminal.activity.narrativeSpeedPattern ?? [0.82, 0.64, 0.52]
            : item.speedKind === "output"
              ? terminal.activity.outputSpeedPattern ?? [0.38, 0.28, 0.22]
              : terminal.activity.actionSpeedPattern ?? [0.46, 0.34, 0.28, 0.4];

      const patternIndex = itemIndex + cycleRef.current;
      const wrappedToStart = itemIndex === 0 && cycleRef.current > 0;
      const loopPenalty = wrappedToStart ? 1.35 : 1;
      const delay = Math.max(60, Math.round(base * pattern[patternIndex % pattern.length] * loopPenalty));

      timeout = window.setTimeout(() => {
        const emittedItem = {
          ...item,
          id: `${item.id}-emit-${emissionRef.current++}`,
        };

        setStreamItems((current) => {
          const nextStream = [...current, emittedItem];
          return nextStream.length > MAX_STREAM_CACHE ? nextStream.slice(nextStream.length - MAX_STREAM_CACHE) : nextStream;
        });

        if (nextIndexRef.current >= flattened.length - 1) {
          nextIndexRef.current = 0;
          cycleRef.current += 1;
        } else {
          nextIndexRef.current += 1;
        }

        scheduleNext();
      }, delay);
    };

    scheduleNext();

    return () => {
      cancelled = true;
      if (timeout) window.clearTimeout(timeout);
    };
  }, [
    flattened,
    terminal.activity.actionSpeedPattern,
    terminal.activity.codeSpeedPattern,
    terminal.activity.narrativeSpeedPattern,
    terminal.activity.outputSpeedPattern,
    terminal.activity.speed,
  ]);

  useEffect(() => {
    const element = streamRef.current;
    if (!element) return;
    element.scrollTop = element.scrollHeight;
  }, [streamItems]);

  const contentSizeClass =
    density === "micro"
      ? "text-[9px] leading-[1.35]"
      : density === "compact"
        ? "text-[10px] leading-[1.4]"
        : density === "roomy"
          ? "text-[12px] leading-[1.46]"
          : "text-[11px] leading-[1.42]";
  const blockGapClass = density === "micro" ? "space-y-1.5" : density === "compact" ? "space-y-[7px]" : "space-y-[9px]";
  const indentClass = density === "micro" ? "pl-4" : "pl-5";
  const bodyPaddingClass = density === "micro" ? "px-2 py-2" : density === "compact" ? "px-2.5 py-2.5" : "px-3 py-3";

  return (
    <div
      className={cn(
        "flex h-full min-h-0 flex-col overflow-hidden font-[family-name:var(--font-mono)]",
        bodyPaddingClass,
        isMatrix ? "bg-[#060a06]" : isDark ? "bg-[#1f2430]" : "bg-[#ffffff]",
      )}
    >
      <div
        ref={streamRef}
        data-terminal-log={terminal.id}
        data-stream-count={streamItems.length}
        className={cn(
          "terminal-scroll-hidden min-h-0 flex-1 overflow-y-auto rounded-[6px] border px-3 py-3",
          contentSizeClass,
          isMatrix
            ? "border-[#1f5f1f] bg-[#060d06] text-[#8effa7]"
            : isDark
              ? "border-white/10 bg-[#202532] text-[#e5e7eb]"
              : "border-[#d7d9dd] bg-[#ffffff] text-[#303235]",
        )}
      >
        <div className={blockGapClass}>
          {streamItems.map((item) => {
            if (item.type === "divider") {
              return <div key={item.id} className={cn("border-t", isMatrix ? "border-[#1b4f28]" : isDark ? "border-white/12" : "border-[#d5d7dc]")} />;
            }

            if (item.type === "narrative") {
              return (
                <div key={item.id} className="flex items-start gap-2.5">
                  <span className={cn("mt-[0.48em] h-[5px] w-[5px] shrink-0 rounded-full", isMatrix ? "bg-[#5fd978]" : isDark ? "bg-[#bfc5cf]" : "bg-[#b8bcc2]")} />
                  <p className={cn("m-0 whitespace-pre-wrap break-words", textToneClass(item.tone, isDark, visualStyle))}>{item.text}</p>
                </div>
              );
            }

            if (item.type === "action") {
              return (
                <div key={item.id} className="flex items-start gap-2.5">
                  <span className={cn("mt-[0.48em] h-[5px] w-[5px] shrink-0 rounded-full", markerClass(item.marker, isDark, visualStyle))} />
                  <div className="min-w-0 flex-1 whitespace-pre-wrap break-words">
                    <span className={cn("font-semibold tracking-[-0.01em]", textToneClass(item.tone, isDark, visualStyle))}>{item.label}</span>
                    {item.tokens.length > 0 ? <span className="ml-1"> </span> : null}
                    {item.tokens.map((token, index) => (
                      <span key={`${item.id}-${index}`} className={inlineTokenClass(token.tone, isDark, visualStyle)}>
                        {token.text}
                      </span>
                    ))}
                  </div>
                </div>
              );
            }

            if (item.type === "tree") {
              return (
                <div key={item.id} className={cn("flex items-start gap-2", indentClass)}>
                  <span className={cn("shrink-0", isMatrix ? "text-[#4fb268]" : isDark ? "text-[#9aa4b2]" : "text-[#b1b5bc]")}>└</span>
                  <div className="min-w-0 flex-1 whitespace-pre-wrap break-words">
                    {item.tokens.map((token, index) => (
                      <span key={`${item.id}-${index}`} className={inlineTokenClass(token.tone, isDark, visualStyle)}>
                        {token.text}
                      </span>
                    ))}
                  </div>
                </div>
              );
            }

            if (item.type === "code") {
              return (
                <TerminalCodeLine
                  key={item.id}
                  code={item.text}
                  language={item.language}
                  isDark={isDark}
                  visualStyle={visualStyle}
                  className={cn(indentClass, "pr-2")}
                />
              );
            }

            if (item.type === "collapsed") {
              return (
                <div key={item.id} className={cn(indentClass, isMatrix ? "text-[#4fb268]" : isDark ? "text-[#9aa4b2]" : "text-[#b1b5bc]")}>
                  {item.text}
                </div>
              );
            }

            if (item.type === "output") {
              return (
                <div key={item.id} className={cn(indentClass, "whitespace-pre-wrap break-words", textToneClass(item.tone, isDark, visualStyle))}>
                  {item.text}
                </div>
              );
            }

            const showLineNumbers = density !== "micro";
            return (
              <div
                key={item.id}
                className={cn(
                  indentClass,
                  "grid min-w-0 grid-cols-[36px_36px_minmax(0,1fr)] overflow-hidden rounded-[2px] font-[family-name:var(--font-mono)]",
                  density === "micro" ? "text-[8px]" : "text-[10px]",
                  diffBackground(item.line, isDark, visualStyle),
                  !showLineNumbers && "grid-cols-[minmax(0,1fr)]",
                )}
              >
                {showLineNumbers ? (
                  <>
                    <span className={cn("px-2 py-[2px] text-right", isMatrix ? "text-[#2f7f43]" : isDark ? "text-[#8f97a6]" : "text-[#a0a5ad]")}>{item.line.before ?? ""}</span>
                    <span className={cn("px-2 py-[2px] text-right", isMatrix ? "text-[#2f7f43]" : isDark ? "text-[#8f97a6]" : "text-[#a0a5ad]")}>{item.line.after ?? ""}</span>
                  </>
                ) : null}
                <span className={cn("px-2 py-[2px] whitespace-pre-wrap break-words", isMatrix ? "text-[#89f7a3]" : isDark ? "text-[#e5e7eb]" : "text-[#4a4d52]")}>{item.line.text}</span>
              </div>
            );
          })}

          <div className={cn("flex items-center gap-2 pt-1", isMatrix ? "text-[#8effa7]" : isDark ? "text-[#d5d9e0]" : "text-[#303235]")}>
            <span>›</span>
            <span className={cn("h-[14px] w-[7px] animate-pulse rounded-[1px]", isMatrix ? "bg-[#7dff97]" : isDark ? "bg-[#d5d9e0]" : "bg-[#303235]")} />
          </div>
        </div>
      </div>
    </div>
  );
}
