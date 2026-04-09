"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

import type { TerminalWindowConfig, WindowPlacement } from "@/lib/simulator-types";
import { cn } from "@/lib/utils";

import { CodexTerminalContent } from "@/components/terminal/codex-terminal-content";
import { MacWindowFrame } from "@/components/ui/mac-window-frame";
import { TrafficLights } from "@/components/ui/traffic-lights";

type ResizeDirection = "n" | "e" | "s" | "w" | "ne" | "nw" | "se" | "sw";

type TerminalWindowProps = {
  stageRef: React.RefObject<HTMLDivElement | null>;
  terminal: TerminalWindowConfig;
  placement: WindowPlacement;
  isFront: boolean;
  onFocus: (id: string) => void;
  onPlacementChange: (id: string, placement: WindowPlacement) => void;
};

const MIN_WIDTH_PX = 250;
const MIN_HEIGHT_PX = 160;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function TerminalWindow({ isFront, onFocus, onPlacementChange, placement, stageRef, terminal }: TerminalWindowProps) {
  const windowRef = useRef<HTMLDivElement | null>(null);
  const [density, setDensity] = useState<"micro" | "compact" | "regular" | "roomy">("regular");
  const isDark = terminal.theme === "dark";
  const visualStyle = terminal.visualStyle ?? "default";
  const isMatrix = visualStyle === "matrix";

  useEffect(() => {
    const element = windowRef.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      const height = entry.contentRect.height;
      if (width < 250 || height < 170) {
        setDensity("micro");
      } else if (width < 310 || height < 220) {
        setDensity("compact");
      } else if (width > 430 && height > 280) {
        setDensity("roomy");
      } else {
        setDensity("regular");
      }
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style = useMemo(
    () => ({
      top: `${placement.top}%`,
      left: `${placement.left}%`,
      width: `${placement.width}%`,
      height: `${placement.height}%`,
      zIndex: isFront ? placement.zIndex + 100 : placement.zIndex,
    }),
    [isFront, placement],
  );

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;

    onFocus(terminal.id);

    const stageRect = stage.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const initialTop = placement.top;
    const initialLeft = placement.left;
    const widthPercent = placement.width;
    const heightPercent = placement.height;
    const maxLeft = 100 - widthPercent;
    const maxTop = 100 - heightPercent;

    const onMove = (moveEvent: PointerEvent) => {
      const deltaX = ((moveEvent.clientX - startX) / stageRect.width) * 100;
      const deltaY = ((moveEvent.clientY - startY) / stageRect.height) * 100;

      onPlacementChange(terminal.id, {
        ...placement,
        left: clamp(initialLeft + deltaX, 0, maxLeft),
        top: clamp(initialTop + deltaY, 0, maxTop),
      });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const startResize = (direction: ResizeDirection) => (event: ReactPointerEvent<HTMLDivElement>) => {
    event.stopPropagation();

    const stage = stageRef.current;
    if (!stage) return;

    onFocus(terminal.id);

    const stageRect = stage.getBoundingClientRect();
    const minWidth = (MIN_WIDTH_PX / stageRect.width) * 100;
    const minHeight = (MIN_HEIGHT_PX / stageRect.height) * 100;
    const startX = event.clientX;
    const startY = event.clientY;
    const initial = placement;

    const onMove = (moveEvent: PointerEvent) => {
      const deltaX = ((moveEvent.clientX - startX) / stageRect.width) * 100;
      const deltaY = ((moveEvent.clientY - startY) / stageRect.height) * 100;

      let nextTop = initial.top;
      let nextLeft = initial.left;
      let nextWidth = initial.width;
      let nextHeight = initial.height;

      if (direction.includes("e")) {
        nextWidth = clamp(initial.width + deltaX, minWidth, 100 - initial.left);
      }

      if (direction.includes("s")) {
        nextHeight = clamp(initial.height + deltaY, minHeight, 100 - initial.top);
      }

      if (direction.includes("w")) {
        const proposedLeft = clamp(initial.left + deltaX, 0, initial.left + initial.width - minWidth);
        nextWidth = initial.width + (initial.left - proposedLeft);
        nextLeft = proposedLeft;
      }

      if (direction.includes("n")) {
        const proposedTop = clamp(initial.top + deltaY, 0, initial.top + initial.height - minHeight);
        nextHeight = initial.height + (initial.top - proposedTop);
        nextTop = proposedTop;
      }

      onPlacementChange(terminal.id, {
        ...placement,
        top: nextTop,
        left: nextLeft,
        width: nextWidth,
        height: nextHeight,
      });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  return (
    <div ref={windowRef} style={style} className="absolute touch-none select-none" onPointerDown={() => onFocus(terminal.id)}>
      <MacWindowFrame
        className={cn(
          "h-full w-full",
          isMatrix
            ? "border-[#1f5f1f] bg-[#060a06] shadow-[0_0_0_1px_rgba(34,197,94,0.24),0_0_24px_rgba(34,197,94,0.18)]"
            : "shadow-[0_14px_30px_rgba(15,23,42,0.2)]",
          !isMatrix && (isDark ? "bg-[#1f2430]" : "bg-[#ffffff]"),
        )}
        contentClassName={isMatrix ? "bg-[#060a06]" : isDark ? "bg-[#1f2430]" : "bg-[#ffffff]"}
        header={
        <header
          onPointerDown={startDrag}
          className={cn(
            "relative flex cursor-grab items-center justify-center border-b px-3",
            density === "micro" ? "h-[28px]" : density === "compact" ? "h-[30px]" : "h-[32px]",
            isMatrix
              ? "border-[#1f5f1f] bg-[#091109] text-[#6dff8f]"
              : isDark
                ? "border-white/8 bg-[#2b313d] text-[#cfd5df]"
                : "border-black/8 bg-[#f6f6f7] text-[#5f6368]",
          )}
        >
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <TrafficLights size="sm" />
          </div>
          <div
            className={cn(
              "max-w-[calc(100%-96px)] truncate text-center font-semibold tracking-[-0.01em]",
              density === "micro" ? "text-[9px]" : "text-[11px]",
              isMatrix && "text-[#87ffa4]",
            )}
          >
            {terminal.title}
          </div>
        </header>
        }
      >
        <CodexTerminalContent terminal={terminal} density={density} />
      </MacWindowFrame>

      <div onPointerDown={startResize("n")} className="absolute inset-x-3 top-0 h-1 cursor-n-resize" />
      <div onPointerDown={startResize("s")} className="absolute inset-x-3 bottom-0 h-1.5 cursor-s-resize" />
      <div onPointerDown={startResize("e")} className="absolute inset-y-3 right-0 w-1.5 cursor-e-resize" />
      <div onPointerDown={startResize("w")} className="absolute inset-y-3 left-0 w-1.5 cursor-w-resize" />
      <div onPointerDown={startResize("ne")} className="absolute right-0 top-0 h-3 w-3 cursor-ne-resize" />
      <div onPointerDown={startResize("nw")} className="absolute left-0 top-0 h-3 w-3 cursor-nw-resize" />
      <div onPointerDown={startResize("se")} className="absolute bottom-0 right-0 h-4 w-4 cursor-se-resize">
        <div className="absolute bottom-[3px] right-[3px] flex flex-col gap-[2px] opacity-70">
          <span className={cn("h-px w-2.5", isMatrix ? "bg-[#49d96a]/70" : isDark ? "bg-white/40" : "bg-black/28")} />
          <span className={cn("h-px w-1.5 self-end", isMatrix ? "bg-[#49d96a]/70" : isDark ? "bg-white/40" : "bg-black/28")} />
        </div>
      </div>
      <div onPointerDown={startResize("sw")} className="absolute bottom-0 left-0 h-3 w-3 cursor-sw-resize" />
    </div>
  );
}
