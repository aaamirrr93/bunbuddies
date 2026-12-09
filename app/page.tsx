import { Container } from "@/components/shared/container";
import { SITE } from "@/constants/site";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_65%)]"
      />
      <Container className="relative flex flex-1 flex-col items-center justify-center gap-6 py-32 text-center">
        <p className="text-[0.7rem] font-medium tracking-[0.5em] text-primary">
          {SITE.nameLatin.toUpperCase()}
        </p>
        <h1 className="text-5xl leading-none font-bold text-balance sm:text-7xl lg:text-8xl">
          {SITE.name}
        </h1>
        <p className="max-w-md text-base leading-relaxed text-balance text-muted-foreground sm:text-lg">
          {SITE.tagline}؛ سفری تصویری از مواد اولیه تا یک برگر کامل.
        </p>
      </Container>
    </main>
  );
}
