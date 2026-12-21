// Placeholder content for the Creator mini-site.

export type CreatorStat = {
  label: string;
  value: string;
};

export type Platform = {
  name: string;
  handle: string;
  followers: string;
  href: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export type Collaboration = {
  slug: string;
  brand: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  goal: string;
  deliverables: string[];
  results: CreatorStat[];
  videoEmbedUrl?: string;
  testimonial?: Testimonial;
};

export type Service = {
  title: string;
  deliverables: string[];
  turnaround: string;
  startingAt: string;
};

export type VideoExample = {
  title: string;
  // Local file in /public (e.g. "/videos/creator/app-1.mp4"). Optional.
  src?: string;
  // Still image shown before the video loads. Optional.
  poster?: string;
  // Link to the original post on Instagram / TikTok / YouTube. Optional.
  href?: string;
  platform?: string;
  // Spec sheet shown under the video. All optional.
  format?: string;
  language?: string;
  type?: string;
};

export type IntroVideo = {
  // Short label on the selector, e.g. "EN".
  code: string;
  language: string;
  title: string;
  src?: string;
  poster?: string;
};

export type ExampleSection = {
  industry: string;
  description: string;
  videos: VideoExample[];
};

export type CreatorPhoto = {
  alt: string;
  // Local file in /public (e.g. "/images/creator/about-1.jpg"). Optional.
  src?: string;
};

// Two hero photos, shown side by side with a wavy right edge.
export const creatorHeroPhotos: CreatorPhoto[] = [
  { alt: "Portrait of Mayra Gomez", src: "/images/my-journey-lavender.png" },
  { alt: "Mayra creating content", src: "/images/creator/traveling-may.jpeg" },
];

export const creatorAbout = {
  heading: "About me",
  paragraphs: [
    "Hi, I'm May! A Mexico-based content creator with a background in software engineering and aviation, bringing a curious and practical perspective to digital storytelling.",
    "I create authentic, relatable content around apps, travel, lifestyle, and beauty, helping brands showcase how their products fit naturally into everyday life.",
  ],
  // Presentation video in the phone frame. English is the default (first);
  // the others appear in the selector under the frame. 
  videos: [
    { code: "EN", language: "English", title: "Intro", src: "/videos/creator/presentation.MOV", poster: "/videos/creator/presentacion.png" },
    { code: "ES", language: "Spanish", title: "Intro", src: "/videos/creator/presentacion.MOV", poster: "/videos/creator/presentacion.png" },
  ] as IntroVideo[],
};

// Visibility switches. Hidden sections keep all their code and data; flip a
// value to `true` when you have real content for it.
export const creatorVisibility = {
  homeBrands: true,
  homeStats: false,
  work: false,
  mediaKitNumbers: false,
  mediaKitAudience: false,
};

const placeholderVideos = (industry: string): VideoExample[] => [
  { title: `${industry} example 1` },
];

export const exampleSections: ExampleSection[] = [
  {
    industry: "Apps",
    description: "Making technology approachable through engaging app demonstrations, practical tutorials, and real-life use cases that highlight how digital tools can simplify everyday life.",
    videos: [
      {
        title: "ALTA",
        src: "/videos/creator/Alta_final.MOV",
        poster: "/videos/creator/alta-poster.png",
        format: "Problem-solution + app demo",
        language: "Spanish",
        type: "Spec UGC",
      },
    ],
  },
  {
    industry: "Travel & Lifestyle",
    description: "Sharing practical travel tips, useful discoveries, and everyday experiences through relatable storytelling, inspired by a life spent exploring new places.",
    videos: [
      {
        title: "THE CROOKED HOUSE",
        src: "/videos/creator/the_crooked_house.MOV",
        poster: "/videos/creator/the_crooked_house-poster.png",
        format: "Storytelling",
        language: "Spanish",
        type: "Spec UGC",
      },
      {
        title: "OMIO",
        src: "/videos/creator/omio.MOV",
        poster: "/videos/creator/omio-poster.jpg",
        format: "B-roll",
        language: "English",
        type: "Spec UGC",
      },
    ],
  },
  {
    industry: "Beauty & Wellness",
    description: "Creating honest, approachable beauty and self-care content focused on practical routines, product experiences, and simple ways to feel your best.",
    videos: [
      {
        title: "ISDIN",
        src: "/videos/creator/isdin.mp4",
        poster: "/videos/creator/isdin-poster.jpg",
        format: "Voiceover + product demo",
        language: "Spanish",
        type: "Spec UGC",
      },
    ],
  },
];

export type Brand = {
  name: string;
  // File in /public. Spaces in the file name must be written as %20.
  logo: string;
  // Short line under the name, e.g. the brand's industry.
  descriptor?: string;
  href?: string;
};

// Brands shown as a logo strip on the Creator home.
export const creatorBrands: Brand[] = [
  {
    name: "Oki",
    descriptor: "Language Learning",
    logo: "/images/logos/oki%20logo.png",
  },
];

export const creatorIntro = {
  headline: "Content that turns attention into action.",
  subline:
    "Helping brands connect with real audience.",
  niches: ["Apps", "Lifestyle", "Travel", "Beauty & Wellness"],
  facts: [
    { label: "Age", value: "28" },
    { label: "Languages", value: "Spanish · English" },
  ] as CreatorStat[],
};

export const creatorStats: CreatorStat[] = [
  { label: "Total followers", value: "00K" },
  { label: "Avg. views per video", value: "00K" },
  { label: "Brand collabs", value: "00" },
];

export const whatBrandsGet: string[] = [
  "Creative Deliverables: Short-form videos, product demonstrations, tutorials, voiceovers, and lifestyle content tailored to your campaign.",
  "Clear Creative Process: From concept and scripting to filming and editing, with timelines agreed upon before production.",
  "Usage & Licensing: Organic and paid usage options available, with licensing terms agreed upon for each collaboration.",  
  "Performance Insights: Post-publication analytics available for content published on my own channels, where platform data is accessible.",
];

export const platforms: Platform[] = [
  {
    name: "Instagram",
    handle: "@maygr.creates",
    followers: "",
    href: "https://www.instagram.com/maygr.creates",
  },
  {
    name: "TikTok",
    handle: "@maygr.creates",
    followers: "",
    href: "https://www.tiktok.com/@maygr.creates",
  },
];

export const audienceFacts: CreatorStat[] = [
  { label: "Top country", value: "Placeholder" },
  { label: "Age range", value: "00–00" },
  { label: "Women / Men", value: "00% / 00%" },
  { label: "Top interest", value: "Placeholder" },
];

export const services: Service[] = [
  {
    title: "Short-form video",
    deliverables: [
      "1 Reel or TikTok (30–60s)",
      "Script and concept included",
      "1 round of revisions",
    ],
    turnaround: "5 business days",
    startingAt: "$20 USD",
  },
  {
    title: "Content package",
    deliverables: [
      "3 short-form videos",
      "5 Stories with link",
      "Performance report",
    ],
    turnaround: "10 business days",
    startingAt: "$50 USD",
  },
  {
    title: "Ongoing partnership",
    deliverables: [
      "Monthly content calendar",
      "4+ pieces per month",
      "Monthly report and call",
    ],
    turnaround: "Monthly",
    startingAt: "$200 USD / mo",
  },
];

export const workProcess: string[] = [
  "You send a brief with goal, budget and timeline.",
  "I reply within 48 hours with a concept and quote.",
  "We lock scope, and I deliver the first draft.",
  "One revision round, then I publish and send results.",
];

export const collaborations: Collaboration[] = [
  {
    slug: "placeholder-brand-one",
    brand: "Placeholder Brand One",
    title: "Product launch campaign",
    year: "2026",
    category: "Launch",
    summary: "Placeholder: one sentence on what you made for this brand.",
    goal: "Placeholder: the brand's goal (e.g. drive 500 sign-ups in 30 days).",
    deliverables: ["1 Reel", "3 Stories", "1 YouTube integration"],
    results: [
      { label: "Views", value: "000K" },
      { label: "Engagement", value: "0.0%" },
      { label: "Link clicks", value: "0,000" },
    ],
    testimonial: {
      quote: "Placeholder: a short quote from the brand about working with you.",
      author: "Placeholder Name",
      role: "Marketing Manager, Placeholder Brand One",
    },
  },
  {
    slug: "placeholder-brand-two",
    brand: "Placeholder Brand Two",
    title: "Always-on content series",
    year: "2025",
    category: "Series",
    summary: "Placeholder: one sentence on what you made for this brand.",
    goal: "Placeholder: the brand's goal (e.g. grow awareness among new audiences).",
    deliverables: ["6 short-form videos", "Monthly report"],
    results: [
      { label: "Views", value: "000K" },
      { label: "Followers gained", value: "+0,000" },
      { label: "Saves", value: "0,000" },
    ],
  },
];
