"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { SimulatorScene, WindowPlacement } from "@/lib/simulator-types";
import { cn } from "@/lib/utils";

import { ChromeBrowser } from "@/components/browser/chrome-browser";
import { TerminalWindow } from "@/components/terminal/terminal-window";

type TerminalSimulatorProps = {
  scene: SimulatorScene;
};

function formatNumber(value: number) {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

function buildPlacementExport(scene: SimulatorScene, placements: Record<string, WindowPlacement>) {
  const lines = scene.terminals.map((terminal) => {
    const placement = placements[terminal.id];
    return `  "${terminal.id}": { top: ${formatNumber(placement.top)}, left: ${formatNumber(placement.left)}, width: ${formatNumber(placement.width)}, height: ${formatNumber(placement.height)}, zIndex: ${placement.zIndex} },`;
  });

  return `export const terminalPlacements = {\n${lines.join("\n")}\n} satisfies Record<string, WindowPlacement>;`;
}

export function TerminalSimulator({ scene }: TerminalSimulatorProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [frontWindowId, setFrontWindowId] = useState(scene.terminals[scene.terminals.length - 1]?.id ?? "");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [placements, setPlacements] = useState<Record<string, WindowPlacement>>(() =>
    Object.fromEntries(scene.terminals.map((terminal) => [terminal.id, terminal.placement])),
  );

  const handlePlacementChange = useCallback((id: string, placement: WindowPlacement) => {
    setPlacements((current) => ({
      ...current,
      [id]: placement,
    }));
  }, []);

  const placementExport = useMemo(() => buildPlacementExport(scene, placements), [placements, scene]);

  useEffect(() => {
    const onCopy = async (event: ClipboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }

      try {
        if (event.clipboardData) {
          event.preventDefault();
          event.clipboardData.setData("text/plain", placementExport);
        } else if (navigator.clipboard?.writeText) {
          event.preventDefault();
          await navigator.clipboard.writeText(placementExport);
        } else {
          throw new Error("Clipboard unavailable");
        }

        setCopyState("copied");
      } catch {
        setCopyState("error");
      }
    };

    window.addEventListener("copy", onCopy);
    return () => window.removeEventListener("copy", onCopy);
  }, [placementExport]);

  useEffect(() => {
    if (copyState === "idle") return;

    const timeout = window.setTimeout(() => setCopyState("idle"), 1800);
    return () => window.clearTimeout(timeout);
  }, [copyState]);

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#10151d]">
      <div ref={stageRef} className="relative h-full w-full">
        <div className="absolute inset-0">
          <ChromeBrowser browser={scene.browser} />
        </div>
        {scene.terminals.map((terminal) => (
          <TerminalWindow
            key={terminal.id}
            terminal={terminal}
            placement={placements[terminal.id]}
            stageRef={stageRef}
            isFront={frontWindowId === terminal.id}
            onFocus={setFrontWindowId}
            onPlacementChange={handlePlacementChange}
          />
        ))}
        <div
          className={cn(
            "pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border px-4 py-2 text-[12px] text-white transition-opacity",
            copyState === "idle" ? "opacity-0" : "opacity-100",
            copyState === "copied" ? "border-emerald-400/40 bg-emerald-500/15" : "border-rose-400/40 bg-rose-500/15",
          )}
        >
          {copyState === "copied" ? "Copied terminalPlacements to clipboard" : "Clipboard copy failed"}
        </div>
      </div>
    </div>
  );
}
