export interface ProjectSection {
  title: string;
  text: string;
  image: string;
  /** Looping screen recording. `image` is its poster and the reduced-motion fallback. */
  video?: string;
  alt: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  year: string;
  description?: string;
  detailImages?: string[];
  role?: string;
  client?: string;
  /** Plays in place of the hero image on the case study page. */
  heroVideo?: string;
  /** Home page card image, for when the hero doesn't suit the card's crop. */
  cardImage?: string;
  /** Silent looping video for the home page card. cardImage is its poster. */
  cardVideo?: string;
  /** Written case study. When set, each plate gets a short note above it. */
  sections?: ProjectSection[];
  status?: string;
  link?: { label: string; href: string };
}

export type ViewMode = 'GRID' | 'LIST';

export type Page = 'HOME' | 'ABOUT' | 'CASE_STUDY' | 'PLAYGROUND' | 'EXPERIMENTS';

export type ThemeMode = 'SYSTEM' | 'LIGHT' | 'DARK';

export interface CVItem {
  year: string;
  role: string;
  company: string;
  location: string;
}
