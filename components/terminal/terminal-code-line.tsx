"use client";

import { Highlight } from "prism-react-renderer";
import { cn } from "@/lib/utils";
import type { TerminalVisualStyle } from "@/lib/simulator-types";

type TerminalCodeLineProps = {
  code: string;
  isDark: boolean;
  visualStyle?: TerminalVisualStyle;
  language?: string;
  lineNumber?: number;
  className?: string;
};

function normalizeLanguage(language?: string) {
  switch ((language ?? "").toLowerCase()) {
    case "ts":
      return "typescript";
    case "tsx":
      return "tsx";
    case "js":
      return "javascript";
    case "jsx":
      return "jsx";
    case "html":
      return "markup";
    case "md":
      return "markdown";
    case "json":
      return "json";
    case "css":
      return "css";
    case "py":
    case "python":
      return "python";
    default:
      return "typescript";
  }
}

function tokenClass(types: string[], isDark: boolean, isMatrix: boolean) {
  if (isMatrix) {
    if (types.includes("comment")) return "text-[#3b8d4d]";
    if (types.includes("keyword")) return "text-[#7dff97]";
    if (types.includes("string")) return "text-[#53e66f]";
    if (types.includes("number")) return "text-[#89ff8f]";
    if (types.includes("function")) return "text-[#6bff8d]";
    if (types.includes("tag")) return "text-[#6dff8f]";
    if (types.includes("attr-name")) return "text-[#79f58d]";
    if (types.includes("attr-value")) return "text-[#4dd96a]";
    if (types.includes("operator") || types.includes("punctuation")) return "text-[#3ec45a]";
    if (types.includes("property")) return "text-[#63e07a]";
    return "text-[#9bffb4]";
  }

  if (types.includes("comment")) return isDark ? "text-[#8b95a7]" : "text-[#8c8f97]";
  if (types.includes("keyword")) return isDark ? "text-[#c792ea]" : "text-[#7c3aed]";
  if (types.includes("string")) return isDark ? "text-[#c3e88d]" : "text-[#2f9b50]";
  if (types.includes("number")) return isDark ? "text-[#f78c6c]" : "text-[#b45309]";
  if (types.includes("function")) return isDark ? "text-[#82aaff]" : "text-[#2563eb]";
  if (types.includes("tag")) return isDark ? "text-[#f07178]" : "text-[#c2410c]";
  if (types.includes("attr-name")) return isDark ? "text-[#ffcb6b]" : "text-[#b7791f]";
  if (types.includes("attr-value")) return isDark ? "text-[#c3e88d]" : "text-[#2f9b50]";
  if (types.includes("operator") || types.includes("punctuation")) return isDark ? "text-[#89ddff]" : "text-[#6b7280]";
  if (types.includes("property")) return isDark ? "text-[#80cbc4]" : "text-[#0f766e]";
  return isDark ? "text-[#e2e8f0]" : "text-[#4da75a]";
}

export function TerminalCodeLine({ className, code, isDark, visualStyle, language, lineNumber }: TerminalCodeLineProps) {
  const isMatrix = visualStyle === "matrix";

  return (
    <Highlight code={code} language={normalizeLanguage(language)}>
      {({ tokens, getLineProps, getTokenProps }) => {
        const line = tokens[0] ?? [];
        return (
          <div
            {...getLineProps({ line, className: "flex gap-2 whitespace-pre-wrap break-words" })}
            className={cn("flex gap-2 whitespace-pre-wrap break-words", className)}
          >
            {typeof lineNumber === "number" ? (
              <span className={cn("shrink-0 select-none", isMatrix ? "text-[#2f7f43]" : isDark ? "text-[#707887]" : "text-[#9aa0a6]")}>
                {String(lineNumber).padStart(2, "0")}
              </span>
            ) : null}
            <span className="min-w-0 break-words">
              {line.map((token, tokenIndex) => (
                <span
                  key={tokenIndex}
                  {...getTokenProps({ token })}
                  className={cn(tokenClass(token.types, isDark, isMatrix))}
                />
              ))}
            </span>
          </div>
        );
      }}
    </Highlight>
  );
}
