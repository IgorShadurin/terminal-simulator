import type { TerminalWindowConfig } from "@/lib/simulator-types";
import { cn } from "@/lib/utils";

type TerminalDensity = "micro" | "compact" | "regular" | "roomy";

type CodexTerminalContentProps = {
  terminal: TerminalWindowConfig;
  density: TerminalDensity;
};

export function CodexTerminalContent({ terminal, density }: CodexTerminalContentProps) {
  const isDark = terminal.theme === "dark";
  const micro = density === "micro";
  const compact = density === "compact";
  const roomy = density === "roomy";
  const tight = micro || compact;

  return (
    <div
      className={cn(
        "flex h-full min-h-0 flex-col overflow-hidden font-[family-name:var(--font-mono)]",
        micro ? "px-2.5 py-2" : compact ? "px-3 py-2.5" : "px-4 py-3",
        isDark ? "bg-[#2b303b]" : "bg-[#f5f5f6]",
      )}
    >
      <div
        className={cn(
          "min-w-0 rounded-[6px] border",
          micro ? "px-2.5 py-2" : compact ? "px-3 py-2" : "px-4 py-2.5",
          isDark ? "border-[#6b737f] text-[#f2f4f6]" : "border-[#c9ced6] text-[#1f2937]",
        )}
      >
        <div className={cn("flex items-center gap-2 font-semibold", micro ? "text-[10px]" : compact ? "text-[11px]" : roomy ? "text-[13px]" : "text-[12px]")}>
          <span className={isDark ? "text-[#8d929b]" : "text-[#697281]"}>&gt;_</span>
          <span className="truncate">OpenAI Codex</span>
          <span className={cn("font-normal", isDark ? "text-[#9fa4ae]" : "text-[#8b94a3]")}>({terminal.startup.version})</span>
        </div>
        <div className={cn("mt-2 space-y-1.5", micro ? "text-[9px] leading-3.5" : compact ? "text-[10px] leading-4" : "text-[11px] leading-5")}>
          <div className="min-w-0">
            <span className={isDark ? "text-[#9fa4ae]" : "text-[#7a8492]"}>model:</span>
            <span className={cn("ml-4", isDark ? "text-[#f3f4f6]" : "text-[#202124]")}>{terminal.startup.model}</span>
            {!micro ? <span className={cn("ml-4", isDark ? "text-[#70c4d6]" : "text-[#1a73e8]")}>/model</span> : null}
            {!tight ? <span className={cn("ml-2", isDark ? "text-[#a5aab3]" : "text-[#8b94a3]")}>to change</span> : null}
          </div>
          {!micro ? (
            <div className="min-w-0 truncate">
              <span className={isDark ? "text-[#9fa4ae]" : "text-[#7a8492]"}>directory:</span>
              <span className={cn("ml-2", isDark ? "text-[#f3f4f6]" : "text-[#202124]")}>{terminal.startup.directory}</span>
            </div>
          ) : null}
        </div>
      </div>

      {!micro ? (
        <p className={cn("mt-3 overflow-hidden font-semibold", compact ? "max-h-[32px] text-[10px] leading-4" : "text-[11px] leading-5", isDark ? "text-[#eef0f3]" : "text-[#202124]")}>
          {terminal.tip}
        </p>
      ) : null}

      {terminal.statusLine && !micro ? (
        <p className={cn("mt-2 truncate", compact ? "text-[10px] leading-4" : "text-[11px] leading-5", isDark ? "text-[#cdd2da]" : "text-[#4b5563]")}>{terminal.statusLine}</p>
      ) : null}

      <div className={cn("mt-3 flex items-center rounded-[4px]", micro ? "px-2.5 py-1.5 text-[9px]" : compact ? "px-3 py-2 text-[10px]" : "px-4 py-2.5 text-[11px]", isDark ? "bg-[#434955] text-[#d6dbe3]" : "bg-[#e8eaee] text-[#374151]")}>
        <span className={cn("mr-3", isDark ? "text-[#f1f2f4]" : "text-[#202124]")}>›</span>
        <span className="truncate">{terminal.prompt}</span>
      </div>

      {!tight ? (
        <p className={cn("mt-2 truncate", "text-[10px]", isDark ? "text-[#9ea4af]" : "text-[#6b7280]")}>{terminal.footer}</p>
      ) : null}
    </div>
  );
}
