import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Media } from "@/components/site/Media";
import { Reveal } from "@/components/site/Reveal";
import { PageIntro } from "@/components/site/SectionHeading";
import { site } from "@/content/site";

const TITLE = "About Mojola Oni — Creative Story & Artistic Practice";
const DESC =
  "From organising school and university events to artistic programming and cultural curation: the creative story of Mojola Oni.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const drives = [
  "African cultural heritage",
  "Emerging and underrepresented artists",
  "Multidisciplinary artistic expression",
  "Theatre, film and storytelling",
  "Cultural representation",
  "Community engagement",
  "Opportunities for young creatives",
];

function Chapter({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section" className="grid gap-8 border-t border-border py-16 lg:grid-cols-12 lg:py-24">
      <div className="lg:col-span-4">
        <p className="font-display text-xl italic text-accent">{number}</p>
        <h2 className="display mt-3 text-4xl sm:text-5xl">{title}</h2>
      </div>
      <div className="space-y-6 text-lg leading-relaxed text-foreground/85 lg:col-span-7 lg:col-start-6">
        {children}
      </div>
    </Reveal>
  );
}

function About() {
  return (
    <>
      <PageIntro eyebrow="About" title={<>A practice built on <span className="italic text-primary">gathering</span> people.</>}>
        Multidisciplinary arts practitioner, cultural curator and creative producer, based in the United Kingdom.
      </PageIntro>

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid gap-6 pb-8 md:grid-cols-12">
          <Media
            src={site.portrait.src}
            alt={site.portrait.alt}
            label="Mojola at work"
            className="aspect-[3/4] md:col-span-5"
            priority
          />
          <div className="md:col-span-6 md:col-start-7 md:mt-32">
            <Media
              src={site.eventPhoto.src}
              alt={site.eventPhoto.alt}
              label="Event photograph"
              className="aspect-[4/5]"
              imgClassName="object-top"
            />
            <p className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {site.eventPhoto.credit}
            </p>
          </div>
        </div>

        <Chapter number="i." title="My Journey">
          <p>
            My creative journey began long before I had a name for it. In secondary school and later at university, I
            found myself organising creative and social events — bringing people together, shaping an evening, and
            making sure everyone in the room had something to hold on to.
          </p>
          <p>
            What started as a passion for gathering grew into something more deliberate. I moved into artistic
            programming, working on how performances, films and spoken word sit alongside one another, and into
            multidisciplinary arts and cultural curation — the craft of building programmes that carry meaning.
          </p>
        </Chapter>

        <Chapter number="ii." title="My Artistic Practice">
          <p>
            My practice moves between performing, programming and producing. I have sung on stage as a performing
            artist, appeared as a cast member in film, contributed to media, and led artistic programming and
            curatorial teams.
          </p>
          <p>
            Across this work, I am interested in how different disciplines — music, film, poetry, dance, theatre and
            visual art — can be woven into a single experience, and in creating the conditions for artists and
            audiences to meet.
          </p>
          <Link to="/work" className="link-underline inline-block pb-1 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            See the creative work →
          </Link>
        </Chapter>

        <Chapter number="iii." title="What Drives My Work">
          <p>The questions I return to are about who gets to be seen, heard and celebrated.</p>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {drives.map((d) => (
              <li key={d} className="flex items-baseline gap-4 border-b border-border py-4 font-display text-2xl">
                <span className="h-px w-4 shrink-0 translate-y-[-0.3rem] bg-primary" aria-hidden />
                {d}
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter number="iv." title="Beyond Borders">
          <p>
            Culture travels. The work I care about connects local communities with the African diaspora and with
            audiences around the world — carrying stories across borders while keeping them rooted in the people they
            come from.
          </p>
          <p>
            My ambition is to take this practice onto international stages: curating festivals, developing original
            productions and building platforms for creative voices that deserve a wider audience.
          </p>
          <div className="pt-2">
            <Button asChild variant="editorialOutline" size="editorial">
              <Link to="/vision">
                Read my creative vision <ArrowRight />
              </Link>
            </Button>
          </div>
        </Chapter>
      </div>
    </>
  );
}
