import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { PageIntro } from "@/components/site/SectionHeading";

const TITLE = "Creative Vision — Mojola Oni";
const DESC =
  "Mojola Oni's long-term artistic ambitions: international festivals, original film and theatre, and platforms for emerging and underrepresented voices.";

export const Route = createFileRoute("/vision")({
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
  component: Vision,
});

const foundations = [
  "Artistic Programming and Curatorial Team Lead at BAFA 2025, coordinating more than 30 artists",
  "Four editions of TAE (2023–2026) as performer, programmer and media contributor",
  "Artistic programming and design for Create to Heal with Odyssey Media House",
  "Cultural programming for The DRAW! Tour, part of Bradford 2025 UK City of Culture",
  "Programme Manager for Black Women in Bradford",
];

const aspirations = [
  { title: "Lead international festivals", text: "Lead and curate international arts festivals." },
  { title: "Original film & theatre", text: "Develop original film and theatrical productions." },
  { title: "Support emerging artists", text: "Establish initiatives that support emerging artists." },
  { title: "Platforms for new voices", text: "Create platforms for underrepresented creative voices." },
  { title: "Collaborate globally", text: "Collaborate with artists internationally." },
  { title: "Diaspora & the world", text: "Connect African diaspora and global audiences." },
  {
    title: "Culture as connection",
    text: "Use cultural programming to encourage representation, expression and community connection.",
  },
];

function Vision() {
  return (
    <>
      <PageIntro eyebrow="Creative vision" title={<>What comes <span className="italic text-primary">next</span>.</>}>
        A practice grounded in Bradford, with ambitions that reach far beyond it. Below, what has been built so far — and
        where the work is heading.
      </PageIntro>

      <section aria-labelledby="foundations" className="mx-auto max-w-7xl px-6 pb-24 sm:px-10">
        <Reveal className="grid gap-10 border-t border-border pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Achieved</p>
            <h2 id="foundations" className="display mt-4 text-4xl sm:text-5xl">The foundations</h2>
            <p className="mt-4 text-muted-foreground">Completed work to date.</p>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {foundations.map((f) => (
              <li key={f} className="flex gap-5 border-b border-border py-5 text-lg leading-relaxed">
                <Check className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section aria-labelledby="aspirations" className="bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
          <div className="max-w-3xl">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-accent">Aspiration · Looking ahead</p>
            <h2 id="aspirations" className="display mt-5 text-5xl sm:text-7xl">
              The work I <span className="italic text-accent">intend</span> to build.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-secondary-foreground/75">
              These are long-term ambitions rather than completed achievements.
            </p>
          </div>
          <ol className="mt-16 grid gap-px bg-secondary-foreground/15 sm:grid-cols-2 lg:grid-cols-3">
            {aspirations.map((a, i) => (
              <Reveal as="li" key={a.title} delay={(i % 3) * 80} className="group bg-secondary p-8 transition-colors duration-500 hover:bg-umber-soft sm:p-10">
                <p className="font-display text-5xl italic text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-8 font-display text-3xl">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-secondary-foreground/75">{a.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
        <Reveal className="grid items-end gap-10 lg:grid-cols-12">
          <h2 className="display text-4xl sm:text-6xl lg:col-span-8">
            Looking for a curator or producer to share in that vision?
          </h2>
          <div className="lg:col-span-4 lg:text-right">
            <Button asChild variant="editorial" size="editorial">
              <Link to="/contact">
                Get in touch <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
