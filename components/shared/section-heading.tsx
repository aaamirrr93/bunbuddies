import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = ComponentProps<"div"> & {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-4", className)} {...props}>
      {eyebrow ? (
        <span className="text-xs font-medium tracking-[0.35em] text-primary">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
