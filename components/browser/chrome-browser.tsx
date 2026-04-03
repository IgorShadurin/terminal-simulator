import type { BrowserWindowConfig } from "@/lib/simulator-types";
import { cn } from "@/lib/utils";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  GridIcon,
  KebabIcon,
  ReloadIcon,
} from "@/components/browser/browser-icons";
import { GoogleResultsPage } from "@/components/browser/google-results-page";
import { MacWindowFrame } from "@/components/ui/mac-window-frame";
import { TrafficLights } from "@/components/ui/traffic-lights";

type ChromeBrowserProps = {
  browser: BrowserWindowConfig;
};

export function ChromeBrowser({ browser }: ChromeBrowserProps) {
  const isDark = browser.theme === "dark";

  return (
    <MacWindowFrame
      className={cn(
        "h-full w-full rounded-none border-0 shadow-none",
        isDark ? "bg-[#202124]" : "bg-[#f5f7fb]",
      )}
      contentClassName={isDark ? "bg-[#202124]" : "bg-white"}
      header={
        <header
          className={cn(
            "border-b",
            isDark ? "border-white/8 bg-[#1f2024] text-[#e8eaed]" : "border-black/8 bg-[#edf2fb] text-[#202124]",
          )}
        >
          <div className="flex h-[28px] items-center px-4">
            <TrafficLights />
            <div className={cn("mx-auto truncate text-[11px] font-medium", isDark ? "text-[#9aa0a6]" : "text-[#5f6368]")}>{browser.activeTabTitle}</div>
            <div className="w-[52px]" />
          </div>
          <div className="flex h-[46px] items-center gap-3 px-4 pb-2">
            <div className={cn("flex items-center gap-2", isDark ? "text-[#9aa0a6]" : "text-[#5f6368]")}>
              <button type="button" className="flex h-7 w-7 items-center justify-center rounded-full">
                <ArrowLeftIcon className="h-[14px] w-[14px]" />
              </button>
              <button type="button" className="flex h-7 w-7 items-center justify-center rounded-full">
                <ArrowRightIcon className="h-[14px] w-[14px]" />
              </button>
              <button type="button" className="flex h-7 w-7 items-center justify-center rounded-full">
                <ReloadIcon className="h-[14px] w-[14px]" />
              </button>
            </div>
            <div
              className={cn(
                "mx-auto flex h-[34px] min-w-0 max-w-[940px] flex-1 items-center gap-3 rounded-full border px-4 text-[12px]",
                isDark
                  ? "border-white/10 bg-[#303134] text-[#e8eaed]"
                  : "border-[#d7dbe1] bg-white text-[#3c4043]",
              )}
            >
              <span className={isDark ? "text-[#bdc1c6]" : "text-[#5f6368]"}>⌘L</span>
              <span className="truncate">{browser.address}</span>
            </div>
            <div className={cn("flex items-center gap-3", isDark ? "text-[#9aa0a6]" : "text-[#5f6368]")}>
              <GridIcon className="h-[16px] w-[16px]" />
              <KebabIcon className="h-[16px] w-[16px]" />
              <span
                className={cn(
                  "flex h-[24px] w-[24px] items-center justify-center rounded-full text-[10px] font-semibold",
                  isDark ? "bg-[#8ab4f8] text-[#202124]" : "bg-[#202124] text-white",
                )}
              >
                N
              </span>
            </div>
          </div>
        </header>
      }
    >
      <GoogleResultsPage browser={browser} />
    </MacWindowFrame>
  );
}
