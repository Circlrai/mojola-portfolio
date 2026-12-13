import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin, Mail } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { PageIntro } from "@/components/site/SectionHeading";
import { contact } from "@/content/site";

const TITLE = "Contact Mojola Oni — Collaborations & Programming";
const DESC =
  "Get in touch with Mojola Oni about artistic collaborations, festival programming, creative production, film, theatre and cultural initiatives.";

export const Route = createFileRoute("/contact")({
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
  component: Contact,
});

const areas = [
  "Artistic collaborations",
  "Festival programming",
  "Creative production opportunities",
  "Film and theatrical projects",
  "Cultural initiatives",
];

const channels = [
  { label: "Email", icon: Mail, value: contact.email, href: contact.email ? `mailto:${contact.email}` : null, display: contact.email },
  { label: "LinkedIn", icon: Linkedin, value: contact.linkedin, href: contact.linkedin, display: "Connect on LinkedIn" },
  { label: "Instagram", icon: Instagram, value: contact.instagram, href: contact.instagram, display: "Follow on Instagram" },
];

function Contact() {
  return (
    <>
      <PageIntro eyebrow="Contact" title={<>Let's create something <span className="italic text-primary">meaningful</span>.</>}>
        I welcome conversations with festivals, producers, artists and cultural organisations.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-6 pb-32 sm:px-10">
        <div className="grid gap-16 border-t border-border pt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Open to</p>
            <ul className="mt-6">
              {areas.map((a, i) => (
                <li key={a} className="flex items-baseline gap-5 border-b border-border py-5 font-display text-2xl sm:text-3xl">
                  <span className="font-sans text-xs text-muted-foreground">0{i + 1}</span>
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <p className="eyebrow">Get in touch</p>
            <ul className="mt-6 space-y-4">
              {channels.map((c) => {
                const Icon = c.icon;
                const inner = (
                  <>
                    <span className="flex size-12 shrink-0 items-center justify-center border border-border transition-colors duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="flex-1">
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{c.label}</span>
                      <span className={c.href ? "mt-1 block font-display text-2xl" : "mt-1 block font-display text-2xl italic text-muted-foreground"}>
                        {c.href ? c.display : `${c.label} — to be added`}
                      </span>
                    </span>
                    {c.href ? <ArrowUpRight className="size-5 text-primary transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden /> : null}
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.label === "Email" ? undefined : "_blank"}
                        rel="noreferrer"
                        className="group flex items-center gap-5 bg-card p-5 transition-colors duration-500 hover:bg-muted"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-5 bg-card p-5">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-10 max-w-md text-sm leading-relaxed text-muted-foreground">
              When writing, a short note on the project, timeline and the kind of collaboration you have in mind is
              always helpful.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
