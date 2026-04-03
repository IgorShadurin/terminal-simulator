import type { BrowserTabConfig, BrowserWindowConfig } from "@/lib/simulator-types";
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

function tabIconPath(tab: BrowserTabConfig) {
  if (tab.title.toLowerCase().includes("issue")) {
    return "/favicons/bug.svg";
  }

  switch (tab.kind) {
    case "google":
      return "/favicons/search.svg";
    case "docs":
      return "/favicons/file-description.svg";
    case "github":
      return "/favicons/git-branch.svg";
    case "openai":
      return "/favicons/terminal-2.svg";
    default:
      return "/favicons/browser.svg";
  }
}

function ChromeTab({
  active,
  isDark,
  tab,
}: {
  active: boolean;
  isDark: boolean;
  tab: BrowserTabConfig;
}) {
  const iconPath = tabIconPath(tab);

  return (
    <div
      className={cn(
        "grid h-[30px] min-w-0 grid-cols-[12px_minmax(0,1fr)_12px] items-center gap-2 rounded-t-[10px] border border-b-0 px-3 text-[11px]",
        active
          ? isDark
            ? "border-white/12 bg-[#2c2d31] text-[#e8eaed]"
            : "border-black/10 bg-white text-[#202124]"
          : isDark
            ? "border-transparent bg-[#1f2024] text-[#9aa0a6]"
            : "border-transparent bg-[#dfe7f5] text-[#5f6368]",
      )}
    >
      <span
        className={cn("h-[12px] w-[12px] shrink-0", active ? (isDark ? "bg-[#d7dbdf]" : "bg-[#374151]") : isDark ? "bg-[#9aa0a6]" : "bg-[#5f6368]")}
        style={{
          WebkitMaskImage: `url(${iconPath})`,
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          WebkitMaskSize: "contain",
          maskImage: `url(${iconPath})`,
          maskRepeat: "no-repeat",
          maskPosition: "center",
          maskSize: "contain",
        }}
      />
      <span className="truncate">{tab.title}</span>
      <span className={cn("text-center text-[10px]", active ? "opacity-80" : "opacity-55")}>×</span>
    </div>
  );
}

export function ChromeBrowser({ browser }: ChromeBrowserProps) {
  const isDark = browser.theme === "dark";
  const activeTab = browser.tabs.find((tab) => tab.active) ?? browser.tabs[0];

  return (
    <MacWindowFrame
      className={cn("h-full w-full rounded-none border-0 shadow-none", isDark ? "bg-[#202124]" : "bg-[#f5f7fb]")}
      contentClassName={isDark ? "bg-[#202124]" : "bg-white"}
      header={
        <header className={cn("border-b", isDark ? "border-white/8 bg-[#1f2024] text-[#e8eaed]" : "border-black/8 bg-[#edf2fb] text-[#202124]")}>
          <div className="flex h-[34px] items-end gap-2 px-3 pt-1">
            <TrafficLights />
            <div className="min-w-0 flex-1 overflow-hidden">
              <div className="flex min-w-max items-end gap-[1px]">
                {browser.tabs.map((tab) => (
                  <div key={tab.id} className="w-[148px] min-w-0">
                    <ChromeTab tab={tab} active={tab.id === activeTab.id} isDark={isDark} />
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              className={cn("mb-[2px] flex h-[22px] w-[22px] items-center justify-center rounded-full text-[16px]", isDark ? "text-[#bdc1c6]" : "text-[#5f6368]")}
            >
              +
            </button>
          </div>
          <div className="flex h-[46px] items-center gap-3 px-4 pb-2">
            <div className={cn("flex items-center gap-1", isDark ? "text-[#9aa0a6]" : "text-[#5f6368]")}>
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
                "mx-auto flex h-[34px] min-w-0 max-w-[960px] flex-1 items-center gap-3 rounded-full border px-4 text-[12px]",
                isDark ? "border-white/10 bg-[#303134] text-[#e8eaed]" : "border-[#d7dbe1] bg-white text-[#3c4043]",
              )}
            >
              <span className={cn("rounded-full px-1.5 py-0.5 text-[11px]", isDark ? "bg-[#1f2024] text-[#8ab4f8]" : "bg-[#f1f3f4] text-[#1a73e8]")}>⌘L</span>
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
