"use client";

import { useRef, useState } from "react";

import type { SimulatorScene } from "@/lib/simulator-types";

import { ChromeBrowser } from "@/components/browser/chrome-browser";
import { TerminalWindow } from "@/components/terminal/terminal-window";

type TerminalSimulatorProps = {
  scene: SimulatorScene;
};

export function TerminalSimulator({ scene }: TerminalSimulatorProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [frontWindowId, setFrontWindowId] = useState(scene.terminals[scene.terminals.length - 1]?.id ?? "");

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
            stageRef={stageRef}
            isFront={frontWindowId === terminal.id}
            onFocus={setFrontWindowId}
          />
        ))}
      </div>
    </div>
  );
}
