export type NavItem = {
  label: string;
  href: string;
};

export type ContactLink = {
  label: string;
  href: string;
  note: string;
};

export type ProjectCard = {
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  result: string;
  tags: string[];
  link: string;
};

export type ArticlePreview = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  slug: string;
};

export type Capability = {
  title: string;
  description: string;
};

export type Principle = {
  title: string;
  text: string;
  tone: "accent" | "secondary" | "muted" | "ink";
};

export type SiteProfile = {
  name: string;
  role: string;
  tagline: string;
  introduction: string;
  availability: string;
  location: string;
  heroBadge: string;
  avatarSrc: string;
  avatarAlt: string;
  resumeLink: string;
  contacts: ContactLink[];
};

export type SeoConfig = {
  siteName: string;
  homeTitle: string;
  homeDescription: string;
  blogTitle: string;
  blogDescription: string;
};
