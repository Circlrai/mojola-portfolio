import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Media } from "@/components/site/Media";
import { Reveal } from "@/components/site/Reveal";
import { ProjectCard } from "@/components/site/ProjectCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { featuredProjects, journey } from "@/content/projects";
import { site } from "@/content/site";

const TITLE = "Mojola Oni — Where Culture Meets Creative Expression";
const DESC =
  "UK-based multidisciplinary arts practitioner, cultural curator and creative producer celebrating culture and amplifying underrepresented voices.";

export const Route = createFileRoute("/")({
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
  component: Home,
});

const pillars = [
  {
    title: "Cultural Curation",
    text: "Bringing artists, audiences and traditions into considered conversation — from sourcing talent to shaping the flow of a programme.",
  },
  {
    title: "Multidisciplinary Arts",
    text: "Working across music, film, spoken word, theatre, dance and visual art, and finding the places where they meet.",
  },
  {
    title: "Community-Centred Creativity",
    text: "Creating accessible spaces where communities, emerging artists and young creatives can take part and be seen.",
  },
];

function Home() {
  const [bafa, tae, cth, draw] = [
    featuredProjects.find((p) => p.slug === "bafa-2025")!,
    featuredProjects.find((p) => p.slug === "tae-the-alternate-experience")!,
    featuredProjects.find((p) => p.slug === "create-to-heal")!,
    featuredProjects.find((p) => p.slug === "the-draw-tour")!,
  ];

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-10 sm:px-10 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-32">
        <div className="flex flex-col justify-center lg:col-span-7 lg:pr-8">
          <p className="eyebrow animate-rise flex items-center gap-3">
            <span className="rule-gold inline-block w-10" aria-hidden />
            {site.base}
          </p>
          <h1 className="display animate-rise mt-8 text-[3.4rem] [animation-delay:100ms] sm:text-8xl lg:text-[5.5rem] xl:text-[6.75rem]">
            Where Culture <span className="italic text-primary">Meets</span> Creative Expression.
          </h1>
          <p className="animate-rise mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground [animation-delay:220ms] sm:text-xl">
            {site.intro}
          </p>
          <div className="animate-rise mt-10 flex flex-wrap gap-4 [animation-delay:320ms]">
            <Button asChild variant="editorial" size="editorial">
              <Link to="/work">
                Explore my work <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="editorialOutline" size="editorial">
              <Link to="/about">About me</Link>
            </Button>
          </div>
        </div>

        <div className="animate-rise relative lg:col-span-5 [animation-delay:200ms]">
          <div className="absolute -right-3 -top-3 hidden h-2/3 w-2/3 border border-accent lg:block" aria-hidden />
          <Media
            src={site.heroPhoto.src}
            alt={site.heroPhoto.alt}
            label="Portrait of Mojola Oni"
            className="relative aspect-[4/5] w-full shadow-[var(--shadow-frame)]"
            imgClassName="object-top"
            priority
          />
          <ul className="mt-6 space-y-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {site.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured work */}
      <section aria-labelledby="featured" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Selected work" title={<span id="featured">Featured projects</span>} />
            <Link to="/work" className="link-underline self-start pb-1 text-sm font-semibold uppercase tracking-[0.18em] text-primary md:self-auto">
              All creative work →
            </Link>
          </div>

          <div className="mt-16 grid gap-16 md:grid-cols-12 md:gap-x-10 lg:mt-20">
            <Reveal className="md:col-span-7">
              <ProjectCard project={bafa} aspect="aspect-[5/4]" />
            </Reveal>
            <Reveal className="md:col-span-5 md:mt-40" delay={120}>
              <ProjectCard project={tae} />
            </Reveal>
            <Reveal className="md:col-span-5 md:col-start-2">
              <ProjectCard project={cth} />
            </Reveal>
            <Reveal className="md:col-span-6 md:mt-28" delay={120}>
              <ProjectCard project={draw} aspect="aspect-[4/3]" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section aria-labelledby="journey" className="bg-card">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Artistic journey" title={<span id="journey">From school stages to city festivals</span>} />
              <Link to="/about" className="link-underline mt-8 inline-block pb-1 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Read my story →
              </Link>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {journey.map((j, i) => (
              <Reveal as="li" key={j.title} delay={i * 60} className="relative grid grid-cols-[5.5rem_1fr] gap-6 border-t border-border py-8 sm:grid-cols-[9rem_1fr]">
                <p className={j.upcoming ? "eyebrow pt-2 text-muted-foreground" : "eyebrow pt-2"}>{j.when}</p>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl">
                    {j.title}
                    {j.upcoming ? <span className="ml-3 align-middle font-sans text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">In planning</span> : null}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{j.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Pillars */}
      <section aria-labelledby="practice" className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
        <SectionHeading eyebrow="Creative practice" title={<span id="practice">Three pillars of the work</span>} />
        <div className="mt-16 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="group bg-background p-8 transition-colors duration-500 hover:bg-card sm:p-10">
              <p className="font-display text-6xl italic text-accent">0{i + 1}</p>
              <h3 className="mt-10 font-display text-3xl transition-colors duration-500 group-hover:text-primary">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy" className="bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-28 sm:px-10 lg:py-40">
          <Reveal>
            <p id="philosophy" className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-accent">
              Artistic philosophy
            </p>
            <p className="display mt-10 text-4xl leading-[1.08] sm:text-6xl lg:text-7xl">
              Culture is a shared inheritance. My work is to make room for it — for the{" "}
              <span className="italic text-accent">voices</span> we rarely hear, the{" "}
              <span className="italic text-accent">stories</span> we carry, and the{" "}
              <span className="italic text-accent">communities</span> that hold them.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Collaborate */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
        <Reveal className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow">Collaborate</p>
            <h2 className="display mt-6 text-5xl sm:text-7xl">
              Have a festival, production or cultural initiative in mind?
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Button asChild variant="editorial" size="editorial">
              <Link to="/contact">
                Start a conversation <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
