import darleyStreetMarket from "@/assets/darley-street-market.jpg.asset.json";
import mojolaVanguard from "@/assets/mojola-vanguard.png.asset.json";
import blackHistoryMonth from "@/assets/black-history-month.jpg.asset.json";
import alternateExperience from "@/assets/alternate-experience.jpg.asset.json";
import mojolaPortrait from "@/assets/mojola-portrait.jpg.asset.json";
import mojolaAtFestival from "@/assets/mojola-at-festival.jpg.asset.json";
import bafaMarketStalls from "@/assets/bafa-market-stalls.jpg.asset.json";
import mojolaHeroPortrait from "@/assets/mojola-hero-portrait.jpg.asset.json";

/**
 * Site-wide editable content for Mojola Oni's portfolio.
 * Replace `null` values with real details as they are confirmed.
 * Never add achievements, quotes or coverage that have not been provided.
 */

export const site = {
  name: "Mojola Oni",
  title: "Multidisciplinary Arts Practitioner | Cultural Curator | Creative Producer",
  roles: ["Multidisciplinary Arts Practitioner", "Cultural Curator", "Creative Producer"],
  base: "Based in the United Kingdom",
  headline: "Where Culture Meets Creative Expression.",
  intro:
    "I create and contribute to artistic experiences that celebrate culture, amplify underrepresented voices and connect communities through multidisciplinary storytelling.",
  /** Professional studio portrait, supplied by Mojolaoluwa Oni. */
  portrait: {
    src: mojolaPortrait.url,
    alt: "Mojola Oni in a pale pink blazer, photographed in a studio",
  },
  /** Festival photograph shown on the About page. */
  eventPhoto: {
    src: mojolaAtFestival.url,
    alt: "Mojola Oni at an outdoor festival, posing with a colleague in front of a City Park canopy",
    credit: "Photograph · Baylinks",
  },
  /** Solo studio portrait shown as the Home page hero. */
  heroPhoto: {
    src: mojolaHeroPortrait.url,
    alt: "Mojola Oni in a pale pink blazer, photographed alone in a studio",
  },
};

/** Contact details — confirmed by Mojolaoluwa Oni. */
export const contact = {
  email: "mojolaoluwadoni@gmail.com",
  linkedin: "https://www.linkedin.com/in/mojolaoluwa-oni/",
  instagram: "https://www.instagram.com/mojolaa_oni/",
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Creative Work" },
  { to: "/recognition", label: "Recognition & Press" },
  { to: "/vision", label: "Creative Vision" },
  { to: "/contact", label: "Contact" },
] as const;

export type PressItem = {
  headline: string;
  publication: string;
  date: string;
  image: string | null;
  imageAlt?: string;
  imageCredit?: string;
  url: string | null;
};

/** Add confirmed articles, features and coverage here. */
export const press: PressItem[] = [
  {
    headline: "Bradford residents tell their stories through photography exhibition at Darley Street Market",
    publication: "Bradford Council",
    date: "4 November 2026",
    image: darleyStreetMarket.url,
    imageAlt: "Darley Street Market exterior with visitors and colourful bunting",
    imageCredit: "Darley Street Market · Image from Bradford Council’s news release",
    url: "https://news.bradford.gov.uk/press-releases/ab16a3aa-3f8e-4f65-90c9-b2c7b8d30f34/bradford-residents-tell-their-stories-through-photography-exhibition-at-darley-street-market",
  },
  {
    headline: "Bradford celebrates black history month through arts, culture",
    publication: "The Sun Nigeria",
    date: "25 October 2026",
    image: blackHistoryMonth.url,
    imageAlt: "Three guests at the Bradford Black History Month celebration",
    imageCredit: "Image from The Sun Nigeria’s article",
    url: "https://thesun.ng/bradford-celebrates-black-history-month-through-arts-culture/",
  },
  {
    headline: "How Mojola Oni turned events into creative pathway",
    publication: "Vanguard News",
    date: "14 September 2026",
    image: mojolaVanguard.url,
    imageAlt: "Mojola Oni wearing a pale pink blazer",
    imageCredit: "Image from Vanguard News’s article",
    url: "https://www.vanguardngr.com/2026/09/how-mojola-oni-found-her-way-into-arts-and-culture/",
  },
  {
    headline: "The Alternate Experience to transform Bradford’s St George’s Hall this October",
    publication: "The Sun Nigeria",
    date: "13 September 2026",
    image: alternateExperience.url,
    imageAlt: "Performers onstage at The Alternate Experience",
    imageCredit: "Image from The Sun Nigeria’s article",
    url: "https://thesun.ng/the-alternate-experience-to-transform-bradfords-st-georges-hall-this-october/",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  organisation?: string;
};

/** Approved testimonials, supplied by Mojolaoluwa Oni. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Mojolaoluwa brought clarity and vision to our festival from the first planning meeting. She found the right artists, shaped a programme that felt coherent and meaningful, and handled the production details with real composure. Audiences responded to the care in every part of the experience. She understands how to turn a cultural idea into an event people remember, and we would work with her again without hesitation.",
    name: "Dr OAK",
    role: "Festival Organiser",
    organisation: "BAFA",
  },
  {
    quote:
      "Working with Mojolaoluwa on Create to Programme was a true creative partnership. She listens closely, asks the questions that sharpen an idea, and makes space for every voice in the room while keeping the work moving. Her experience across several disciplines means she sees connections others miss, and she leads with both generosity and rigour. The programme became stronger, braver and more considered because of her involvement.",
    name: "Damilola Adetomiwa",
    role: "CEO",
    organisation: "The Odyssey Media House, Create to Programme",
  },
  {
    quote:
      "Mojolaoluwa is a curator who genuinely understands artists. She values the integrity of the work, protects the creative process, and presents it with thought and respect. Her producing is careful and well organised, and her curatorial choices are grounded in a deep understanding of culture and community. I felt supported and trusted at every stage, and the work reached its audience exactly as I hoped it would.",
    name: "Baylinks",
    role: "Artistic Professional",
  },
];

export const recognition = {
  event: "BAFA — Bradford African Festival of Arts 2025",
  occasion: "Closing ceremony",
  description:
    "Recognised at the festival's closing ceremony for her contribution to the festival and its future.",
  /** Official award title — to be provided. */
  officialTitle: null as string | null,
  /** Award photograph — supplied by Mojola Oni. */
  photo: bafaMarketStalls.url,
};
