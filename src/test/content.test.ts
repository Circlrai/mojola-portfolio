import { describe, expect, it } from "vitest";
import { getProject } from "@/content/projects";
import { contact, press, site, testimonials } from "@/content/site";

describe("Confirmed press coverage", () => {
  it.each([
    "https://www.vanguardngr.com/2026/09/how-mojola-oni-found-her-way-into-arts-and-culture/",
    "https://thesun.ng/bradford-celebrates-black-history-month-through-arts-culture/",
    "https://thesun.ng/the-alternate-experience-to-transform-bradfords-st-georges-hall-this-october/",
  ])("includes the supplied article %s with its hosted photograph", (url) => {
    const article = press.find((item) => item.url === url);
    expect(article).toBeDefined();
    expect(article?.image).toMatch(/^\/__l5e\/assets-v1\//);
  });
  it("links to the supplied Bradford Council article with a hosted photo", () => {
    const article = press.find((item) => item.url === "https://news.bradford.gov.uk/press-releases/ab16a3aa-3f8e-4f65-90c9-b2c7b8d30f34/bradford-residents-tell-their-stories-through-photography-exhibition-at-darley-street-market");
    expect(article).toBeDefined();
    expect(article?.image).toMatch(/^\/__l5e\/assets-v1\/.+\/darley-street-market\.jpg$/);
  });
});

describe("Contact details", () => {
  it("uses the confirmed email, LinkedIn and Instagram on every page", () => {
    expect(contact.email).toBe("mojolaoluwadoni@gmail.com");
    expect(contact.linkedin).toBe("https://www.linkedin.com/in/mojolaoluwa-oni/");
    expect(contact.instagram).toBe("https://www.instagram.com/mojolaa_oni/");
  });
});

describe("Project content rules", () => {
  it("presents TAE 2027 only as upcoming, with four completed editions 2023–2026", () => {
    const tae = getProject("tae-the-alternate-experience")!;
    const completed = tae.timeline!.filter((e) => e.status === "completed").map((e) => e.year);
    expect(completed).toEqual(["2023", "2024", "2025", "2026"]);
    expect(tae.timeline!.find((e) => e.year === "2027")?.status).toBe("upcoming");
  });

  it("limits BAFA participation to the 2025 edition", () => {
    expect(getProject("bafa-2025")!.period).toBe("2025");
  });
});

describe("Supplied photographs", () => {
  it.each([
    ["tae-the-alternate-experience", "tae-performance.jpg"],
    ["bafa-2025", "bafa-performance.jpg"],
    ["the-draw-tour", "draw-workshop.jpg"],
    ["create-to-heal", "create-to-heal-group.jpg"],
    ["expression-in-redemption", "expression-in-redemption-group.jpg"],
  ])("uses the supplied photograph for %s", (slug, filename) => {
    const cover = getProject(slug)?.gallery[0];
    expect(cover?.src?.split("/").at(-1)).toBe(filename);
    expect(cover?.src).toMatch(/^\/__l5e\/assets-v1\//);
  });

  it("adds the three further BAFA photographs to the BAFA gallery", () => {
    const bafa = getProject("bafa-2025")!;
    const filenames = bafa.gallery.map((m) => m.src?.split("/").at(-1));
    expect(filenames).toEqual(
      expect.arrayContaining(["bafa-performance.jpg", "bafa-keynote.jpg", "bafa-guests.jpg", "bafa-photo-call.jpg"]),
    );
    for (const name of ["bafa-keynote.jpg", "bafa-guests.jpg", "bafa-photo-call.jpg"]) {
      const slot = bafa.gallery.find((m) => m.src?.endsWith(name));
      expect(slot?.src).toMatch(/^\/__l5e\/assets-v1\//);
      expect(slot?.caption.length).toBeGreaterThan(0);
    }
  });

  it("uses the studio portrait for the About page's 'Mojola at work' frame", () => {
    expect(site.portrait.src).toMatch(/^\/__l5e\/assets-v1\/.+\/mojola-portrait\.jpg$/);
    expect(site.portrait.alt).toContain("Mojola Oni");
  });

  it("keeps the festival photograph's photographer credit for the About page", () => {
    expect(site.eventPhoto.src).toMatch(/^\/__l5e\/assets-v1\/.+\/mojola-at-festival\.jpg$/);
    expect(site.eventPhoto.credit).toBe("Photograph · Baylinks");
  });

  it("uses the supplied solo studio portrait as the home page hero", () => {
    expect(site.heroPhoto.src).toMatch(/^\/__l5e\/assets-v1\/.+\/mojola-hero-portrait\.jpg$/);
    expect(site.heroPhoto.alt).toContain("Mojola Oni");
  });

  it("uses the supplied auditorium photograph for Black Women in Bradford", () => {
    const cover = getProject("black-women-in-bradford")?.gallery[0];
    expect(cover?.src?.split("/").at(-1)).toBe("black-women-in-bradford.jpg");
    expect(cover?.src).toMatch(/^\/__l5e\/assets-v1\//);
    expect(cover?.caption.length).toBeGreaterThan(0);
  });
});

describe("Approved testimonials", () => {
  it("shows the three supplied quotes with their exact attributions", () => {
    expect(testimonials.map((t) => t.name)).toEqual(["Dr OAK", "Damilola Adetomiwa", "Baylinks"]);
    expect(testimonials[0]).toMatchObject({ role: "Festival Organiser", organisation: "BAFA" });
    expect(testimonials[1]).toMatchObject({
      role: "CEO",
      organisation: "The Odyssey Media House, Create to Programme",
    });
    expect(testimonials[2]).toMatchObject({ role: "Artistic Professional" });
    expect(testimonials[2]?.organisation).toBeUndefined();
    expect(testimonials[0]?.quote).toContain("turn a cultural idea into an event people remember");
    expect(testimonials[1]?.quote).toContain("true creative partnership");
    expect(testimonials[2]?.quote).toContain("a curator who genuinely understands artists");
  });
});
