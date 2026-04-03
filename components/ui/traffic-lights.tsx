import { cn } from "@/lib/utils";

type TrafficLightsProps = {
  size?: "sm" | "md";
};

export function TrafficLights({ size = "md" }: TrafficLightsProps) {
  const dot = size === "sm" ? "h-[10px] w-[10px]" : "h-[12px] w-[12px]";
  const gap = size === "sm" ? "gap-[6px]" : "gap-[8px]";

  return (
    <div className={cn("flex items-center", gap)}>
      <span className={cn(dot, "rounded-full bg-[#ff5f57] ring-1 ring-black/10")} />
      <span className={cn(dot, "rounded-full bg-[#febc2e] ring-1 ring-black/10")} />
      <span className={cn(dot, "rounded-full bg-[#28c840] ring-1 ring-black/10")} />
    </div>
  );
}
