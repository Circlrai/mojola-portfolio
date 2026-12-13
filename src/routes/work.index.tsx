import { createFileRoute } from "@tanstack/react-router";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { PageIntro } from "@/components/site/SectionHeading";
import { projects } from "@/content/projects";

const TITLE = "Creative Work — Mojola Oni";
const DESC =
  "Festivals, multidisciplinary events and cultural programmes curated, produced and performed by Mojola Oni, including BAFA 2025 and TAE.";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Work,
});

// Editorial rhythm: alternating spans, offsets and aspect ratios.
const layout = [
  { col: "md:col-span-7", aspect: "aspect-[5/4]" },
  { col: "md:col-span-5 md:mt-48", aspect: "aspect-[4/5]" },
  { col: "md:col-span-5 md:col-start-2", aspect: "aspect-[4/5]" },
  { col: "md:col-span-6 md:mt-32", aspect: "aspect-[4/3]" },
  { col: "md:col-span-6", aspect: "aspect-[4/3]" },
  { col: "md:col-span-5 md:col-start-8 md:mt-40", aspect: "aspect-[4/5]" },
];

function Work() {
  return (
    <>
      <PageIntro eyebrow="Creative work" title={<>Programmes, festivals <span className="italic text-primary">&amp;</span> stories.</>}>
        A selection of artistic programming, cultural curation, performance and creative production across Bradford and
        beyond.
      </PageIntro>
      <section aria-label="Projects" className="mx-auto max-w-7xl px-6 pb-32 sm:px-10">
        <div className="grid gap-20 border-t border-border pt-16 md:grid-cols-12 md:gap-x-10">
          {projects.map((p, i) => {
            const l = layout[i % layout.length]!;
            return (
              <Reveal key={p.slug} className={l.col} delay={(i % 2) * 120}>
                <ProjectCard project={p} index={i} aspect={l.aspect} />
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
