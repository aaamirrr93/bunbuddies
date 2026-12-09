import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SectionProps = ComponentProps<"section"> & {
  tone?: "default" | "muted";
};

export function Section({
  className,
  tone = "default",
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative w-full py-20 sm:py-28 lg:py-36",
        tone === "muted" && "bg-muted/40",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
