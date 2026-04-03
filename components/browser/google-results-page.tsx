import type { BrowserWindowConfig } from "@/lib/simulator-types";
import { cn } from "@/lib/utils";

import { KebabIcon, MicrophoneIcon, SearchIcon, SparkIcon } from "@/components/browser/browser-icons";

type GoogleResultsPageProps = {
  browser: BrowserWindowConfig;
};

export function GoogleResultsPage({ browser }: GoogleResultsPageProps) {
  const isDark = browser.theme === "dark";

  return (
    <div className={cn("h-full overflow-auto", isDark ? "bg-[#202124] text-[#e8eaed]" : "bg-white text-[#202124]")}>
      <div className="mx-auto grid max-w-[1380px] grid-cols-[minmax(0,1fr)_330px] gap-8 px-10 py-5">
        <div className="min-w-0">
          <div className="flex items-center gap-5">
            <div className="text-[28px] leading-none tracking-[-0.04em]">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </div>
            <div
              className={cn(
                "flex h-[44px] min-w-0 flex-1 items-center rounded-full border px-5 text-[16px] shadow-sm",
                isDark ? "border-white/10 bg-[#303134]" : "border-[#dfe1e5] bg-white",
              )}
            >
              <span className="truncate">{browser.query}</span>
              <div className={cn("ml-auto flex items-center gap-4", isDark ? "text-[#bdc1c6]" : "text-[#5f6368]")}>
                <span className="text-[18px]">✕</span>
                <MicrophoneIcon className="h-[18px] w-[18px]" />
                <SearchIcon className="h-[18px] w-[18px]" />
              </div>
            </div>
          </div>

          <div className={cn("mt-5 flex items-center gap-7 border-b pb-3 text-[13px]", isDark ? "border-white/10 text-[#9aa0a6]" : "border-[#ebebeb] text-[#5f6368]")}>
            {browser.navItems.map((item, index) => (
              <span
                key={item}
                className={cn(
                  index === 1 && (isDark ? "border-b-2 border-[#e8eaed] pb-3 text-[#e8eaed]" : "border-b-2 border-[#202124] pb-3 text-[#202124]"),
                )}
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {browser.filters.map((filter) => (
              <span
                key={filter}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-[12px]",
                  isDark ? "border-white/12 bg-[#2b2c2f] text-[#e8eaed]" : "border-[#dadce0] bg-white text-[#3c4043]",
                )}
              >
                {filter}
              </span>
            ))}
          </div>

          <div className={cn("mt-5 border-b pb-5", isDark ? "border-white/10" : "border-[#ebebeb]")}>
            <div className={cn("flex items-center gap-2 text-[13px]", isDark ? "text-[#d2e3fc]" : "text-[#3c4043]")}>
              <SparkIcon className="h-[14px] w-[14px]" />
              <span>{browser.overview.label}</span>
            </div>
            <div className="mt-3 grid grid-cols-[minmax(0,1fr)_360px] gap-8">
              <div>
                <p className={cn("text-[14px] leading-7", isDark ? "text-[#e8eaed]" : "text-[#202124]")}>{browser.overview.text}</p>
                <h3 className={cn("mt-3 text-[14px] font-semibold", isDark ? "text-[#e8eaed]" : "text-[#202124]")}>Key points</h3>
                <ul className={cn("mt-2 space-y-2 pl-5 text-[14px] leading-6", isDark ? "text-[#bdc1c6]" : "text-[#4d5156]")}>
                  {browser.overview.bullets.map((bullet) => (
                    <li key={bullet} className="list-disc">
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className={cn("mt-3 text-[12px]", isDark ? "text-[#9aa0a6]" : "text-[#5f6368]")}>{browser.overview.source}</div>
                <button
                  type="button"
                  className={cn(
                    "mt-4 flex h-[42px] w-[240px] items-center justify-center rounded-full border text-[14px]",
                    isDark ? "border-[#5f6368] text-[#8ab4f8]" : "border-[#d2e3fc] text-[#1a73e8]",
                  )}
                >
                  Show more
                </button>
              </div>
              <div className={cn("rounded-[20px] p-3", isDark ? "bg-[#2b2c31]" : "bg-[#f7f9fc]")}>
                {browser.sidePanel.map((item, index) => (
                  <div
                    key={item.title}
                    className={cn(
                      "grid grid-cols-[minmax(0,1fr)_72px] gap-4 py-3",
                      index !== 0 && (isDark ? "border-t border-white/10" : "border-t border-[#dfe3eb]"),
                    )}
                  >
                    <div>
                      <div className={cn("text-[14px]", isDark ? "text-[#e8eaed]" : "text-[#202124]")}>{item.title}</div>
                      <div className={cn("mt-1 text-[13px] leading-5", isDark ? "text-[#bdc1c6]" : "text-[#5f6368]")}>{item.description}</div>
                    </div>
                    <div className={cn("h-[72px] rounded-[12px]", isDark ? "bg-[linear-gradient(135deg,#4a566d,#7183a6)]" : "bg-[linear-gradient(135deg,#d7dce6,#b9c2d3)]")} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className={cn("mt-4 text-[12px]", isDark ? "text-[#9aa0a6]" : "text-[#70757a]")}>{browser.stats}</p>

          <div className="mt-4 space-y-8 pr-4 pb-16">
            {browser.results.map((result) => (
              <article key={result.url} className="max-w-[780px]">
                <div className={cn("text-[12px]", isDark ? "text-[#9aa0a6]" : "text-[#5f6368]")}>{result.breadcrumb}</div>
                <h2 className={cn("mt-1 text-[23px] font-normal leading-8", isDark ? "text-[#8ab4f8]" : "text-[#1a0dab]")}>{result.title}</h2>
                <p className={cn("mt-1 text-[14px] leading-6", isDark ? "text-[#bdc1c6]" : "text-[#4d5156]")}>{result.snippet}</p>
                <div className={cn("mt-1 text-[13px]", isDark ? "text-[#9aa0a6]" : "text-[#5f6368]")}>{result.url}</div>
                {result.sitelinks ? (
                  <div className={cn("mt-4 grid max-w-[560px] grid-cols-2 gap-x-8 gap-y-4 border-t pt-4", isDark ? "border-white/10" : "border-[#ebebeb]")}>
                    {result.sitelinks.map((sitelink) => (
                      <div key={sitelink.title}>
                        <div className={cn("text-[16px]", isDark ? "text-[#8ab4f8]" : "text-[#1a0dab]")}>{sitelink.title}</div>
                        <p className={cn("mt-1 text-[13px] leading-5", isDark ? "text-[#bdc1c6]" : "text-[#4d5156]")}>{sitelink.snippet}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>

        <aside className="pt-[112px]">
          <div className={cn("rounded-[20px] border p-5 shadow-sm", isDark ? "border-white/10 bg-[#2b2c31]" : "border-[#ebebeb] bg-white")}>
            <div className="flex items-center justify-between">
              <h3 className={cn("text-[20px] font-normal", isDark ? "text-[#e8eaed]" : "text-[#202124]")}>Related searches</h3>
              <KebabIcon className={cn("h-[16px] w-[16px]", isDark ? "text-[#9aa0a6]" : "text-[#5f6368]")} />
            </div>
            <div className="mt-4 space-y-3">
              {browser.relatedSearches.map((search) => (
                <div
                  key={search}
                  className={cn(
                    "rounded-full border px-4 py-3 text-[15px]",
                    isDark ? "border-white/10 bg-[#303134] text-[#e8eaed]" : "border-[#dadce0] bg-[#f8f9fa] text-[#202124]",
                  )}
                >
                  {search}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
