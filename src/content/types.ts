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

/**
 * A screenshot or screen recording.
 * - image: `src` is the full path, e.g. "/projects/tomova/admin/dashboard.jpg"
 * - video: `src` has no extension; "<src>.mp4" and a "<src>.jpg" poster must both exist
 */
export type Media = {
  type: "image" | "video";
  src: string;
  caption: string;
  /** Mobile screens are shown in a narrow phone-shaped frame. Defaults to desktop. */
  device?: "desktop" | "mobile";
};

/** One application inside a product (landing page, admin, mobile app…), shown as a tab. */
export type AppShowcase = {
  id: string;
  name: string;
  audience: string;
  description: string;
  highlights: string[];
  media: Media[];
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
  /** The applications that make up the product, one tab each. */
  apps: AppShowcase[];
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
      apps: string;
      usedBy: string;
      mediaSoon: string;
      enlarge: string;
      close: string;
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
  footer: { location: string; backToTop: string; navLabel: string };
  mobileBar: { label: string };
};
