import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { Media } from "./Media";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index,
  className,
  aspect = "aspect-[4/5]",
}: {
  project: Project;
  index?: number;
  className?: string;
  aspect?: string;
}) {
  const cover = project.gallery[0];
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className={cn("group block", className)}
      aria-label={`${project.title}${project.subtitle ? ` — ${project.subtitle}` : ""}, ${project.period}`}
    >
      <Media
        src={cover?.src ?? null}
        alt={cover?.caption ?? project.title}
        label={`${project.title} photograph`}
        className={cn("w-full", aspect)}
      />
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {index !== undefined ? `${String(index + 1).padStart(2, "0")} · ` : ""}
            {project.period}
          </p>
          <h3 className="mt-2 font-display text-3xl transition-colors duration-500 group-hover:text-primary sm:text-4xl">
            {project.title}
          </h3>
          {project.subtitle ? <p className="mt-1 font-display text-lg italic text-muted-foreground">{project.subtitle}</p> : null}
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        </div>
        <ArrowUpRight
          className="mt-1 size-5 shrink-0 text-primary transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
          aria-hidden
        />
      </div>
    </Link>
  );
}
