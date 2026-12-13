import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  className,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="eyebrow flex items-center gap-3">
        <span className="rule-gold inline-block w-8" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="display mt-5 text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
      {children ? <div className="mt-6 text-lg leading-relaxed text-muted-foreground">{children}</div> : null}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mx-auto max-w-7xl px-6 pb-16 pt-16 sm:px-10 sm:pt-24 lg:pb-24">
      <p className="eyebrow animate-rise flex items-center gap-3">
        <span className="rule-gold inline-block w-10" aria-hidden />
        {eyebrow}
      </p>
      <h1 className="display animate-rise mt-6 max-w-5xl text-5xl [animation-delay:120ms] sm:text-7xl lg:text-8xl">
        {title}
      </h1>
      {children ? (
        <div className="animate-rise mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground [animation-delay:240ms] sm:text-xl">
          {children}
        </div>
      ) : null}
    </header>
  );
}

/** Small note flagging details awaiting confirmation. */
export function PendingNote({ items, className }: { items: string[]; className?: string }) {
  if (!items.length) return null;
  return (
    <aside className={cn("border-l-2 border-accent bg-card px-5 py-4 text-sm", className)}>
      <p className="eyebrow text-[0.65rem]">Awaiting confirmation</p>
      <ul className="mt-2 space-y-1 text-muted-foreground">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </aside>
  );
}
