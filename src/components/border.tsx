import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Border({
  invert = false,
  className,
  children,
}: {
  invert?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative before:absolute after:absolute before:top-0 before:left-0 before:h-px before:w-6 after:top-0 after:right-0 after:left-8 after:h-px",
        invert ? "before:bg-white after:bg-white/10" : "before:bg-neutral-950 after:bg-neutral-950/10",
        className,
      )}
    >
      {children}
    </div>
  );
}
