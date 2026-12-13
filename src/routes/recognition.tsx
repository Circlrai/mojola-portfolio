import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Quote } from "lucide-react";
import { Media } from "@/components/site/Media";
import { Reveal } from "@/components/site/Reveal";
import { PageIntro, SectionHeading } from "@/components/site/SectionHeading";
import { press, testimonials } from "@/content/site";

const TITLE = "Recognition & Press — Mojola Oni";
const DESC =
  "Recognition, media coverage and testimonials for Mojola Oni's work in artistic programming and cultural curation, including BAFA 2025.";

export const Route = createFileRoute("/recognition")({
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
  component: Recognition,
});

const testimonialSlots = ["Festival organiser", "Collaborator", "Artistic professional"];

function Recognition() {
  return (
    <>
      <PageIntro eyebrow="Recognition & press" title={<>Acknowledged <span className="italic text-primary">along</span> the way.</>} />

      {/* Press */}
      <section aria-labelledby="press" className="bg-card">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
          <SectionHeading eyebrow="Press & media" title={<span id="press">Articles, features &amp; coverage</span>} />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {press.length
              ? press.map((item) => {
                  const body = (
                    <>
                      <Media src={item.image} alt={item.imageAlt ?? item.headline} label={item.publication} className="aspect-[4/3] w-full" />
                      {item.imageCredit ? <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.imageCredit}</p> : null}
                      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                        {item.publication} · {item.date}
                      </p>
                      <h3 className="mt-3 flex items-start justify-between gap-3 font-display text-2xl transition-colors group-hover:text-primary">
                        {item.headline}
                        {item.url ? <ArrowUpRight className="mt-1 size-5 shrink-0" aria-hidden /> : null}
                      </h3>
                    </>
                  );
                  return item.url ? (
                    <a key={item.headline} href={item.url} target="_blank" rel="noreferrer" className="group block">
                      {body}
                    </a>
                  ) : (
                    <div key={item.headline}>{body}</div>
                  );
                })
              : [1, 2, 3].map((n) => (
                  <Reveal key={n} delay={n * 80} className="border border-dashed border-foreground/25 p-5">
                    <Media src={null} alt="" label="Press image" className="aspect-[4/3] w-full" />
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Publication · Date</p>
                    <p className="mt-3 font-display text-2xl italic text-muted-foreground">Headline to be added</p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Placeholder card</p>
                  </Reveal>
                ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section aria-labelledby="testimonials" className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32">
        <SectionHeading eyebrow="Testimonials" title={<span id="testimonials">In the words of collaborators</span>} />
        <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-3">
          {testimonials.length
            ? testimonials.map((t) => (
                <figure key={t.name} className="flex flex-col bg-background p-8 sm:p-10">
                  <Quote className="size-8 text-accent" strokeWidth={1} aria-hidden />
                  <blockquote className="mt-6 flex-1 font-display text-2xl leading-snug">{t.quote}</blockquote>
                  <figcaption className="mt-8 border-t border-border pt-5">
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {t.role}
                      {t.organisation ? `, ${t.organisation}` : ""}
                    </p>
                  </figcaption>
                </figure>
              ))
            : testimonialSlots.map((slot) => (
                <div key={slot} className="flex flex-col bg-background p-8 sm:p-10">
                  <Quote className="size-8 text-accent/60" strokeWidth={1} aria-hidden />
                  <p className="mt-6 flex-1 font-display text-2xl italic leading-snug text-muted-foreground">
                    Approved testimonial to be added.
                  </p>
                  <div className="mt-8 border-t border-border pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Placeholder · {slot}</p>
                  </div>
                </div>
              ))}
        </div>
      </section>
    </>
  );
}
