import { Container } from "@/components/shared/container";

export default function Loading() {
  return (
    <div className="flex flex-1 items-center justify-center bg-background">
      <Container className="flex flex-col items-center gap-6 py-24 text-center">
        <div
          aria-hidden="true"
          className="size-16 animate-pulse rounded-full border border-primary/30 bg-primary/10"
        />
        <p className="text-sm text-muted-foreground">در حال آماده‌سازی صحنه…</p>
      </Container>
    </div>
  );
}
