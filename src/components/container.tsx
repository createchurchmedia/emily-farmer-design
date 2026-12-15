import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
};

export function Container({ as, className, children, id }: ContainerProps) {
  const Tag = as ?? "div";
  return (
    <Tag id={id} className={cn("mx-auto max-w-7xl px-6 lg:px-8", className)}>
      {children}
    </Tag>
  );
}
