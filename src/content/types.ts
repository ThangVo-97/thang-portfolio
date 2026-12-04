export type Locale = "en" | "vi";

export const locales: Locale[] = ["en", "vi"];

/** URL path of each locale's home page (relative to basePath). */
export const localePath: Record<Locale, string> = { en: "/", vi: "/vi/" };

export type Service = {
  id: string;
  name: string;
  description: string;
  includes: string[];
  timeline: string;
};

export type CaseStudy = {
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  results: string[];
  timeline: string;
  features: string[];
  tech: string[];
  /** Screen recordings in public/videos/ (path without extension; .mp4 video and .jpg poster). */
  media: { src: string; caption: string }[];
  /** Add the live demo here once it is public, e.g. { label: "Live demo", href: "https://..." }. */
  links: { label: string; href: string }[];
};

export type Option = { value: string; label: string };

export type Content = {
  meta: { title: string; description: string };
  nav: {
    skip: string;
    primaryLabel: string;
    menuOpen: string;
    menuClose: string;
    services: string;
    work: string;
    process: string;
    about: string;
    contact: string;
    cta: string;
    switchLanguage: string;
  };
  newTab: string;
  hero: {
    eyebrow: string;
    headline: string;
    intro: string;
    role: string;
    tagline: string;
    primaryCta: string;
    secondaryCta: string;
    reply: string;
    cardTitle: string;
    cardItems: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    timelineLabel: string;
    note: string;
    items: Service[];
  };
  work: {
    eyebrow: string;
    title: string;
    labels: {
      problem: string;
      solution: string;
      results: string;
      timeline: string;
      features: string;
      tech: string;
      demoSoon: string;
      media: string;
    };
    projects: CaseStudy[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: { title: string; text: string }[];
    updatesTitle: string;
    updates: string[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    points: { title: string; text: string }[];
    backgroundTitle: string;
    stackTitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    reply: string;
    quickTitle: string;
    form: {
      title: string;
      name: string;
      email: string;
      projectType: string;
      budget: string;
      timeline: string;
      message: string;
      messagePlaceholder: string;
      choose: string;
      projectTypes: Option[];
      budgets: Option[];
      timelines: Option[];
      sendWhatsApp: string;
      sendEmail: string;
      hint: string;
      subject: string;
    };
  };
  footer: { location: string };
  mobileBar: { label: string };
};
