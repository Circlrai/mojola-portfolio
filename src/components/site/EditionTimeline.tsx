import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { TimelineEdition } from "@/content/projects";
import { cn } from "@/lib/utils";

/** Interactive, keyboard-accessible timeline of annual editions (tabs pattern). */
export function EditionTimeline({ editions }: { editions: TimelineEdition[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const onKey = (e: KeyboardEvent) => {
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (active + 1) % editions.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (active - 1 + editions.length) % editions.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = editions.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const current = editions[active] ?? editions[0]!;

  return (
    <div>
      <div role="tablist" aria-label="Editions" className="relative flex overflow-x-auto" onKeyDown={onKey}>
        <span className="absolute inset-x-0 top-[1.15rem] h-px bg-border" aria-hidden />
        {editions.map((ed, i) => {
          const selected = i === active;
          const upcoming = ed.status === "upcoming";
          return (
            <button
              key={ed.year}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className="group relative flex min-w-24 flex-1 flex-col items-start gap-4 pb-2 text-left"
            >
              <span
                className={cn(
                  "relative z-10 mt-3 size-2.5 rounded-full border transition-all duration-500",
                  selected ? "scale-150 border-primary bg-primary" : "border-foreground/40 bg-background group-hover:border-primary",
                  upcoming && !selected && "border-dashed",
                )}
                aria-hidden
              />
              <span
                className={cn(
                  "font-display text-3xl transition-colors duration-500 sm:text-5xl",
                  selected ? "text-primary" : "text-foreground/45 group-hover:text-foreground",
                )}
              >
                {ed.year}
              </span>
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {upcoming ? "Upcoming" : "Completed"}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
        key={current.year}
        className="animate-rise mt-10 grid gap-6 border-t border-border pt-10 md:grid-cols-12"
      >
        <p className="font-display text-2xl italic md:col-span-4">
          TAE {current.year}
          {current.status === "upcoming" ? <span className="eyebrow mt-2 block not-italic">In planning</span> : null}
        </p>
        <ul className="space-y-3 md:col-span-8">
          {current.highlights.map((h) => (
            <li key={h} className="flex gap-4 text-lg leading-relaxed">
              <span className="mt-3 h-px w-5 shrink-0 bg-accent" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
