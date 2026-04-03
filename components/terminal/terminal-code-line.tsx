"use client";

import { Highlight } from "prism-react-renderer";
import { cn } from "@/lib/utils";

type TerminalCodeLineProps = {
  code: string;
  isDark: boolean;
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

function tokenClass(types: string[], isDark: boolean) {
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

export function TerminalCodeLine({ className, code, isDark, language, lineNumber }: TerminalCodeLineProps) {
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
              <span className={cn("shrink-0 select-none", isDark ? "text-[#707887]" : "text-[#9aa0a6]")}>
                {String(lineNumber).padStart(2, "0")}
              </span>
            ) : null}
            <span className="min-w-0 break-words">
              {line.map((token, tokenIndex) => (
                <span
                  key={tokenIndex}
                  {...getTokenProps({ token })}
                  className={cn(tokenClass(token.types, isDark))}
                />
              ))}
            </span>
          </div>
        );
      }}
    </Highlight>
  );
}
