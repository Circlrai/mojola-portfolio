import { Link } from "@tanstack/react-router";
import { contact, nav, site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-display text-4xl leading-tight sm:text-5xl">{site.name}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-secondary-foreground/70">
              {site.title}
            </p>
            <Link
              to="/contact"
              className="link-underline mt-10 inline-block pb-1 font-display text-2xl italic text-accent"
            >
              Let's create something together →
            </Link>
          </div>
          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-accent">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link-underline pb-0.5 text-secondary-foreground/80 hover:text-secondary-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-accent">Connect</p>
            <ul className="mt-5 space-y-3 text-sm text-secondary-foreground/80">
              <li>{contact.email ? <a className="link-underline" href={`mailto:${contact.email}`}>{contact.email}</a> : "Email — to be added"}</li>
              <li>{contact.linkedin ? <a className="link-underline" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> : "LinkedIn — to be added"}</li>
              <li>{contact.instagram ? <a className="link-underline" href={contact.instagram} target="_blank" rel="noreferrer">Instagram</a> : "Instagram — to be added"}</li>
            </ul>
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-3 border-t border-secondary-foreground/15 pt-8 text-xs text-secondary-foreground/60 sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>{site.base}</p>
        </div>
      </div>
    </footer>
  );
}
