import taePerformance from "@/assets/tae-performance.jpg.asset.json";
import bafaPerformance from "@/assets/bafa-performance.jpg.asset.json";
import bafaKeynote from "@/assets/bafa-keynote.jpg.asset.json";
import bafaGuests from "@/assets/bafa-guests.jpg.asset.json";
import bafaPhotoCall from "@/assets/bafa-photo-call.jpg.asset.json";
import drawWorkshop from "@/assets/draw-workshop.jpg.asset.json";
import createToHealGroup from "@/assets/create-to-heal-group.jpg.asset.json";
import expressionGroup from "@/assets/expression-in-redemption-group.jpg.asset.json";
import blackWomenInBradford from "@/assets/black-women-in-bradford.jpg.asset.json";

/**
 * Structured, editable project content.
 * Only confirmed facts belong here. Anything awaiting confirmation is flagged
 * in `pending` and shown on the page as a clearly labelled note.
 */

export type MediaSlot = {
  /** Image URL once supplied; null renders a labelled placeholder. */
  src: string | null;
  caption: string;
};

export type VideoSlot = {
  title: string;
  /** YouTube or Vimeo URL once available. */
  url: string | null;
};

export type ExternalLink = {
  label: string;
  url: string | null;
};

export type TimelineEdition = {
  year: string;
  status: "completed" | "upcoming";
  highlights: string[];
};

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  period: string;
  location: string | null;
  role: string;
  summary: string;
  disciplines: string[];
  overview: string[];
  contributions: string[];
  significance: string[];
  gallery: MediaSlot[];
  videos: VideoSlot[];
  links: ExternalLink[];
  pending?: string[];
  timeline?: TimelineEdition[];
  featured?: boolean;
};

const photos = (title: string, n = 4): MediaSlot[] =>
  Array.from({ length: n }, (_, i) => ({ src: null, caption: `${title} — photograph ${i + 1}` }));

export const projects: Project[] = [
  {
    slug: "bafa-2025",
    title: "BAFA",
    subtitle: "Bradford African Festival of Arts",
    period: "2025",
    location: "Bradford, UK",
    role: "Artistic Programming and Curatorial Team Lead; Artistic Community Coordinator",
    summary:
      "Curating more than 30 artists across African artistic disciplines for a festival themed Ubuntu — I Am Because We Are.",
    disciplines: ["Dance", "Choreography", "Traditional poetry", "Song", "Performance"],
    overview: [
      "BAFA is an annual festival celebrating African arts in Bradford. The 2025 edition was shaped around the theme Ubuntu — I Am Because We Are, a philosophy of shared humanity and collective belonging.",
      "Mojola's confirmed participation is in the 2025 edition.",
    ],
    contributions: [
      "Sourced, recruited and coordinated more than 30 artists across African artistic disciplines, including dancers, choreographers, traditional poets, singers and other performers.",
      "Contributed to artistic curation by connecting local and African diaspora talent with festival performance opportunities.",
      "Coordinated multidisciplinary artistic presentations across the festival programme.",
    ],
    significance: [
      "The programme brought local and African diaspora artists onto a shared stage, reflecting the festival's Ubuntu theme in the way the line-up itself was built.",
      "At the closing ceremony, Mojola received recognition for her contribution to the festival and its future.",
    ],
    gallery: [
      { src: bafaPerformance.url, caption: "Musicians and singers performing on the outdoor BAFA stage" },
      { src: bafaKeynote.url, caption: "A speaker addressing guests at the BAFA 2025 celebration" },
      { src: bafaGuests.url, caption: "Guests seated at the festival banquet" },
      { src: bafaPhotoCall.url, caption: "A group photograph in front of the backdrop of African nations" },
      ...photos("BAFA 2025", 3).slice(1),
    ],
    videos: [{ title: "BAFA 2025 — festival video", url: null }],
    links: [{ label: "Bradford African Festival of Arts", url: null }],
    pending: ["Official title of the closing-ceremony recognition"],
    featured: true,
  },
  {
    slug: "tae-the-alternate-experience",
    title: "TAE",
    subtitle: "The Alternate Experience",
    period: "2023–2026",
    location: "Bradford, UK",
    role: "Performing Artist (Sanctified Choir), Artistic Programming Team Member and Media Contributor",
    summary:
      "An annual youth-led multidisciplinary arts programme of live music, film, spoken word and cultural storytelling.",
    disciplines: ["Live music", "Film", "Spoken word", "Cultural storytelling"],
    overview: [
      "TAE — The Alternate Experience — is an annual youth-led multidisciplinary arts programme featuring live music, film, spoken word and cultural storytelling.",
      "Mojola has participated across four annual editions, from 2023 to 2026, with broadly similar creative responsibilities each year.",
    ],
    contributions: [
      "Performing artist with the Sanctified Choir.",
      "Member of the artistic programming team.",
      "Media contributor.",
      "Cast member in Joy Is Bitter, a film addressing mental health, featured in TAE 2023 and premiered on YouTube.",
    ],
    significance: [
      "Four consecutive editions trace a sustained commitment to youth-led creativity and to programmes where music, film and spoken word share one stage.",
      "Joy Is Bitter extended the programme's storytelling into conversations about mental health.",
    ],
    timeline: [
      {
        year: "2023",
        status: "completed",
        highlights: [
          "Approximately 250 attendees.",
          "Mojola featured as a cast member in Joy Is Bitter, a film addressing mental health, which premiered on YouTube.",
          "Performing artist with the Sanctified Choir, artistic programming and media contribution.",
        ],
      },
      {
        year: "2024",
        status: "completed",
        highlights: [
          "Held at St George's Hall, Bradford.",
          "Performing artist with the Sanctified Choir, artistic programming and media contribution.",
        ],
      },
      {
        year: "2025",
        status: "completed",
        highlights: [
          "Performing artist with the Sanctified Choir, artistic programming and media contribution.",
        ],
      },
      {
        year: "2026",
        status: "completed",
        highlights: [
          "Performing artist with the Sanctified Choir, artistic programming and media contribution.",
        ],
      },
      {
        year: "2027",
        status: "upcoming",
        highlights: ["Currently being planned."],
      },
    ],
    gallery: [
      { src: taePerformance.url, caption: "A lead singer and choir performing onstage at The Alternate Experience" },
      ...photos("TAE", 6).slice(1),
    ],
    videos: [{ title: "Joy Is Bitter (TAE 2023)", url: null }],
    links: [{ label: "Joy Is Bitter on YouTube", url: null }],
    featured: true,
  },
  {
    slug: "create-to-heal",
    title: "Create to Heal",
    period: "July 2025",
    location: null,
    role: "Artistic Programming and Design Team Member, with Odyssey Media House",
    summary:
      "A multidisciplinary event bringing together film, poetry and creative storytelling around a healing-centred narrative.",
    disciplines: ["Film", "Poetry", "Creative storytelling"],
    overview: [
      "Create to Heal was a multidisciplinary artistic event bringing together film, poetry and creative storytelling around a healing-centred narrative.",
      "The programme featured Joy Is Bitter alongside poetry performances.",
    ],
    contributions: [
      "Collaborated with Odyssey Media House as a member of the artistic programming and design team.",
      "Supported creative programme development.",
      "Helped shape the artistic flow of the event.",
      "Assisted in integrating different artistic disciplines into one programme.",
    ],
    significance: [
      "The event placed healing at the centre of its narrative, letting film and poetry speak to one another rather than sit side by side.",
    ],
    gallery: [
      { src: createToHealGroup.url, caption: "A group photograph of participants at Create to Heal" },
      ...photos("Create to Heal", 4).slice(1),
    ],
    videos: [{ title: "Create to Heal — event video", url: null }],
    links: [{ label: "Odyssey Media House", url: null }],
    pending: [
      "Exact partnership relationships with associated organisations: Theatre in the Mill, Bradford 2025, Cinema for All and the National Science and Media Museum.",
      "Event location",
    ],
    featured: true,
  },
  {
    slug: "the-draw-tour",
    title: "The DRAW! Tour",
    period: "2025",
    location: "Bradford, UK",
    role: "Cultural Programming and Curatorial Team Member",
    summary:
      "Part of Bradford 2025 UK City of Culture's Our Patch community creative programme, inspired by David Hockney.",
    disciplines: ["Visual arts", "Community workshops", "Participation"],
    overview: [
      "The DRAW! Tour formed part of Bradford 2025 UK City of Culture's Our Patch community creative programme, inspired by David Hockney.",
      "The tour opened visual arts participation to the wider community, making drawing accessible to people of all backgrounds and experience.",
    ],
    contributions: [
      "Supported creative workshop coordination.",
      "Prepared artistic spaces for participants.",
      "Engaged with artists involved in the programme.",
      "Supported participant interaction during sessions.",
    ],
    significance: [
      "Accessible visual arts participation sits at the heart of the work: creating spaces where anyone can pick up a pencil and take part in their city's year of culture.",
    ],
    gallery: [
      { src: drawWorkshop.url, caption: "Children and adults taking part in a drawing workshop at The DRAW! Tour" },
      ...photos("The DRAW! Tour", 4).slice(1),
    ],
    videos: [],
    links: [{ label: "Bradford 2025 — Our Patch", url: null }],
    featured: true,
  },
  {
    slug: "expression-in-redemption",
    title: "Expression in Redemption",
    period: "April 2026",
    location: null,
    role: "Creative Production and Event Delivery, with Signature Backer",
    summary:
      "A multidisciplinary creative event exploring spoken word, live performance, creative storytelling and reflective dialogue.",
    disciplines: ["Spoken word", "Live performance", "Storytelling", "Dialogue"],
    overview: [
      "Expression in Redemption was a multidisciplinary creative event exploring spoken word, live performance, creative storytelling and reflective dialogue.",
    ],
    contributions: [
      "Worked with Signature Backer, supporting creative production and event delivery.",
      "Contributed to coordinating an audience experience that combined artistic expression with reflection.",
    ],
    significance: [
      "The event paired performance with reflective dialogue, giving audiences room both to experience the work and to respond to it.",
    ],
    gallery: [
      { src: expressionGroup.url, caption: "Participants holding their artworks at Expression in Redemption" },
      ...photos("Expression in Redemption", 4).slice(1),
    ],
    videos: [],
    links: [{ label: "Signature Backer", url: null }],
    pending: ["Event location"],
  },
  {
    slug: "black-women-in-bradford",
    title: "Black Women in Bradford",
    period: "October 2026",
    location: "Bradford, UK",
    role: "Programme Manager",
    summary:
      "A cultural programme celebrating Black women's history, heritage, identity and contributions through creative activities.",
    disciplines: ["Heritage", "Creative activities", "Community"],
    overview: [
      "Black Women in Bradford is a cultural programme celebrating Black women's history, heritage, identity and contributions through creative activities.",
    ],
    contributions: [
      "Programme Manager.",
      "Supported artistic programming, coordination and presentation.",
      "Supported event delivery.",
    ],
    significance: [
      "The programme centres cultural representation and community engagement, creating space to celebrate Black women's experiences in the city.",
    ],
    gallery: [
      {
        src: blackWomenInBradford.url,
        caption: "Three women at a Black Women in Bradford session, holding programme flyers in an auditorium",
      },
      ...photos("Black Women in Bradford", 4).slice(1),
    ],
    videos: [],
    links: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const featuredProjects = projects.filter((p) => p.featured);

/** Artistic journey milestones, in order. Only confirmed items. */
export const journey = [
  {
    when: "School & university",
    title: "Where it began",
    text: "Organising creative and social events in secondary school and at university.",
  },
  {
    when: "2023",
    title: "TAE — The Alternate Experience",
    text: "First of four editions as performer, programmer and media contributor; cast in Joy Is Bitter.",
  },
  {
    when: "2025",
    title: "BAFA, Create to Heal & The DRAW! Tour",
    text: "Leading artistic programming at BAFA and contributing to Bradford's year as UK City of Culture.",
  },
  {
    when: "2026",
    title: "Expression in Redemption & Black Women in Bradford",
    text: "Creative production in April; Programme Manager for Black Women in Bradford in October.",
  },
  {
    when: "Upcoming",
    title: "TAE 2027",
    text: "The next edition of TAE is currently being planned.",
    upcoming: true,
  },
];
