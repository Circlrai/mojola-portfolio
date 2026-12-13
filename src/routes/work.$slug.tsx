import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Media } from "@/components/site/Media";
import { Reveal } from "@/components/site/Reveal";
import { VideoEmbed } from "@/components/site/VideoEmbed";
import { EditionTimeline } from "@/components/site/EditionTimeline";
import { PendingNote } from "@/components/site/SectionHeading";
import { getProject, projects } from "@/content/projects";
import { recognition } from "@/content/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found — Mojola Oni" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.project;
    const title = `${p.title}${p.subtitle ? ` — ${p.subtitle}` : ""} (${p.period}) · Mojola Oni`;
    return {
      meta: [
        { title },
        { name: "description", content: p.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: p.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="display text-5xl">Project not found</h1>
      <Link to="/work" className="link-underline mt-8 inline-block pb-1 text-primary">
        Back to creative work
      </Link>
    </div>
  ),
  component: ProjectPage,
});

function Block({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <Reveal as="section" className={cn("grid gap-6 border-t border-border py-14 lg:grid-cols-12", className)}>
      <h2 className="eyebrow lg:col-span-3 lg:pt-2">{label}</h2>
      <div className="min-w-0 lg:col-span-8 lg:col-start-5">{children}</div>
    </Reveal>
  );
}

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length]!;
  const [hero, ...rest] = p.gallery;
  const isBafa = p.slug === "bafa-2025";

  const facts = [
    { k: "Period", v: p.period },
    { k: "Location", v: p.location ?? "To be confirmed" },
    { k: "Role", v: p.role },
  ];

  return (
    <article>
      <header className="mx-auto max-w-7xl px-6 pt-10 sm:px-10 sm:pt-14">
        <Link to="/work" className="link-underline inline-flex items-center gap-2 pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" aria-hidden /> Creative work
        </Link>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow animate-rise">{p.disciplines.join(" · ")}</p>
            <h1 className="display animate-rise mt-6 text-6xl [animation-delay:100ms] sm:text-8xl lg:text-9xl">{p.title}</h1>
            {p.subtitle ? (
              <p className="animate-rise mt-4 font-display text-2xl italic text-muted-foreground [animation-delay:160ms] sm:text-3xl">{p.subtitle}</p>
            ) : null}
          </div>
          <p className="animate-rise self-end text-lg leading-relaxed text-muted-foreground [animation-delay:240ms] lg:col-span-4">
            {p.summary}
          </p>
        </div>
        <dl className="mt-14 grid border-y border-border sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.k} className="border-border py-6 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0">
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{f.k}</dt>
              <dd className={cn("mt-2 font-display text-xl leading-snug", !p.location && f.k === "Location" && "italic text-muted-foreground")}>{f.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="py-14">
          <Media src={hero?.src ?? null} alt={hero?.caption ?? p.title} label={hero?.caption ?? p.title} className="aspect-[16/9] w-full" priority />
        </div>

        <Block label="Project overview">
          <div className="space-y-5 font-display text-2xl leading-snug sm:text-3xl">
            {p.overview.map((o) => (
              <p key={o}>{o}</p>
            ))}
          </div>
        </Block>

        {p.timeline ? (
          <Block label="Editions">
            <EditionTimeline editions={p.timeline} />
          </Block>
        ) : null}

        <Block label="Artistic contributions">
          <ul className="space-y-0">
            {p.contributions.map((c, i) => (
              <li key={c} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-border py-5 text-lg leading-relaxed last:border-0">
                <span className="font-display text-xl italic text-accent">{String(i + 1).padStart(2, "0")}</span>
                {c}
              </li>
            ))}
          </ul>
        </Block>

        <Block label="Creative significance">
          <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
            {p.significance.map((s) => (
              <p key={s}>{s}</p>
            ))}
          </div>
          {isBafa ? (
            <Link to="/recognition" className="link-underline mt-6 inline-block pb-1 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {recognition.officialTitle ?? "View recognition"} →
            </Link>
          ) : null}
        </Block>

        {rest.length ? (
          <Block label="Photograph gallery">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {rest.map((m, i) => (
                <Media
                  key={m.caption}
                  src={m.src}
                  alt={m.caption}
                  label={m.caption}
                  className={cn("w-full", i % 3 === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/5]")}
                />
              ))}
            </div>
          </Block>
        ) : null}

        {p.videos.length ? (
          <Block label="Video">
            <div className="grid gap-10">
              {p.videos.map((v) => (
                <VideoEmbed key={v.title} title={v.title} url={v.url} />
              ))}
            </div>
          </Block>
        ) : null}

        {p.links.length || p.pending?.length ? (
          <Block label="Supporting media & links">
            {p.links.length ? (
              <ul className="divide-y divide-border border-y border-border">
                {p.links.map((l) => (
                  <li key={l.label}>
                    {l.url ? (
                      <a href={l.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between py-5 font-display text-2xl transition-colors hover:text-primary">
                        {l.label}
                        <ExternalLink className="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
                      </a>
                    ) : (
                      <div className="flex items-center justify-between py-5">
                        <span className="font-display text-2xl">{l.label}</span>
                        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Link to be added</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            ) : null}
            {p.pending?.length ? <PendingNote items={p.pending} className="mt-8" /> : null}
          </Block>
        ) : null}
      </div>

      <nav aria-label="Next project" className="mt-12 bg-secondary text-secondary-foreground">
        <Link to="/work/$slug" params={{ slug: next.slug }} className="group mx-auto flex max-w-7xl flex-col gap-4 px-6 py-20 sm:px-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-accent">Next project</p>
            <p className="display mt-4 text-5xl transition-colors duration-500 group-hover:text-accent sm:text-7xl">{next.title}</p>
          </div>
          <ArrowRight className="size-8 transition-transform duration-500 group-hover:translate-x-2" strokeWidth={1.25} aria-hidden />
        </Link>
      </nav>
    </article>
  );
}
