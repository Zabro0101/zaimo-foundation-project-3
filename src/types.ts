export type Language = "en" | "sw";

export interface Program {
  id: string;
  titleEn: string;
  titleSw: string;
  descEn: string;
  descSw: string;
  image: string;
  linkTextEn: string;
  linkTextSw: string;
  category: "water" | "education" | "food" | "general";
}

export interface TeamMember {
  name: string;
  roleEn: string;
  roleSw: string;
  image: string;
  bioEn: string;
  bioSw: string;
}

export interface Testimonial {
  textEn: string;
  textSw: string;
  authorEn: string;
  authorSw: string;
  locationEn: string;
  locationSw: string;
}

export interface GalleryItem {
  id: string;
  category: "all" | "water" | "food" | "education" | "community" | "emergency";
  captionEn: string;
  captionSw: string;
  image: string;
}

export interface BlogArticle {
  id: string;
  date: string;
  categoryEn: string;
  categorySw: string;
  titleEn: string;
  titleSw: string;
  summaryEn: string;
  summarySw: string;
  contentEn: string;
  contentSw: string;
  image: string;
  readTime: string;
}

export interface MapLocation {
  id: string;
  name: string;
  x: number; // percentage coordinate on SVG map (relative)
  y: number; // percentage coordinate on SVG map (relative)
  projectsEn: string[];
  projectsSw: string[];
  status: "completed" | "active" | "planned";
}
