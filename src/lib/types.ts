export type Locale = "en" | "es";

export type SkillToolId =
  | "nextjs"
  | "react"
  | "typescript"
  | "tailwind"
  | "vercel"
  | "github"
  | "figma"
  | "claude"
  | "codex"
  | "cursor";

export type HeroChrome = {
  theme: "ssc" | "countme" | "ontrack" | "ontrack-ops" | "firmus" | "rio";
  nav: string[];
  lang: string;
  eyebrow?: string;
  headline?: string;
  support: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

export type Project = {
  id: string;
  title: Record<Locale, string>;
  category: Record<Locale, string>;
  description: Record<Locale, string>;
  url?: string;
  year: string;
  poster: string;
  mobilePoster: string;
  reel: string;
  videos: string[];
  logo: string;
  heroChrome: HeroChrome;
};

export type SiteContent = {
  nav: Record<Locale, Record<string, string>>;
  hero: Record<
    Locale,
    {
      title: string;
      tagline: string;
      support: string;
      primaryCta: string;
      secondaryCta: string;
      about: string;
      cv: string;
    }
  >;
  about: Record<
    Locale,
    { title: string; paragraphs: string[]; highlights: { label: string; value: string }[] }
  >;
  work: Record<
    Locale,
    {
      title: string;
      subtitle: string;
      visit: string;
      sitesTitle: string;
      sitesSubtitle: string;
      nimbus: {
        badge: string;
        category: string;
        title: string;
        description: string;
        statusNote: string;
        cta: string;
        windowLabel: string;
      };
    }
  >;
  skills: Record<
    Locale,
    {
      stackTitle: string;
      stackSupport: string;
      stackIdle: string;
      tools: {
        id: SkillToolId;
        group: "production" | "ai";
        groupLabel: string;
        name: string;
        role: string;
      }[];
    }
  >;
  contact: Record<
    Locale,
    {
      title: string;
      subtitle: string;
      cvLabel: string;
      cvEn: string;
      cvEs: string;
      email: string;
      phone: string;
      linkedin: string;
      linkedinLabel: string;
    }
  >;
  footer: Record<Locale, string>;
};
