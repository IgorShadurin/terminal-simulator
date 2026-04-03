import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

type MacWindowFrameProps = {
  children: ReactNode;
  header: ReactNode;
  className?: string;
  contentClassName?: string;
  style?: CSSProperties;
};

export function MacWindowFrame({
  children,
  className,
  contentClassName,
  header,
  style,
}: MacWindowFrameProps) {
  return (
    <section
      style={style}
      className={cn(
        "grid overflow-hidden rounded-[10px] border border-black/14 [grid-template-rows:auto_minmax(0,1fr)]",
        className,
      )}
    >
      {header}
      <div className={cn("min-h-0", contentClassName)}>{children}</div>
    </section>
  );
}
