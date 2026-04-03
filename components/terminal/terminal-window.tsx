"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

import type { TerminalWindowConfig, WindowPlacement } from "@/lib/simulator-types";
import { cn } from "@/lib/utils";

import { CodexTerminalContent } from "@/components/terminal/codex-terminal-content";
import { MacWindowFrame } from "@/components/ui/mac-window-frame";
import { TrafficLights } from "@/components/ui/traffic-lights";

type TerminalWindowProps = {
  stageRef: React.RefObject<HTMLDivElement | null>;
  terminal: TerminalWindowConfig;
  isFront: boolean;
  onFocus: (id: string) => void;
};

export function TerminalWindow({ isFront, onFocus, stageRef, terminal }: TerminalWindowProps) {
  const windowRef = useRef<HTMLDivElement | null>(null);
  const [placement, setPlacement] = useState<WindowPlacement>(terminal.placement);
  const [density, setDensity] = useState<"micro" | "compact" | "regular" | "roomy">("regular");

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

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    const windowEl = windowRef.current;
    if (!stage || !windowEl) return;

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

      setPlacement((current) => ({
        ...current,
        left: Math.max(0, Math.min(maxLeft, initialLeft + deltaX)),
        top: Math.max(0, Math.min(maxTop, initialTop + deltaY)),
      }));
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const isDark = terminal.theme === "dark";

  return (
    <div ref={windowRef} style={style} className="absolute touch-none" onPointerDown={() => onFocus(terminal.id)}>
      <MacWindowFrame
        className={cn(
          "h-full w-full shadow-[0_14px_30px_rgba(15,23,42,0.2)]",
          isDark ? "bg-[#2b303b]" : "bg-[#f3f4f6]",
        )}
        contentClassName={isDark ? "bg-[#2b303b]" : "bg-[#f3f4f6]"}
        header={
          <header
            onPointerDown={handlePointerDown}
            className={cn(
              "grid cursor-grab grid-cols-[78px_minmax(0,1fr)] items-center border-b px-3",
              density === "micro" ? "h-[28px]" : density === "compact" ? "h-[30px]" : "h-[32px]",
              "border-black/8 bg-[#f6f6f7] text-[#5f6368]",
            )}
          >
            <TrafficLights size="sm" />
            <div className={cn("truncate text-center font-medium", density === "micro" ? "text-[10px]" : "text-[12px]")}>{terminal.title}</div>
          </header>
        }
      >
        <CodexTerminalContent terminal={terminal} density={density} />
      </MacWindowFrame>
    </div>
  );
}
