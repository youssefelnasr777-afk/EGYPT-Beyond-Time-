export type Source = { title: string; url: string };

/** Shape of one bilingual content row (matches the content_items table). */
export type ContentSeed = {
  collection: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  subtitleAr?: string;
  subtitleEn?: string;
  summaryAr?: string;
  summaryEn?: string;
  /** Light markdown: paragraphs, "## " headings, "- " bullets */
  bodyAr?: string;
  bodyEn?: string;
  image?: string;
  category?: string;
  sortOrder?: number;
  data?: Record<string, unknown>;
  sources?: Source[];
};

export type PlaceSeed = {
  slug: string;
  nameAr: string;
  nameEn: string;
  city: string;
  governorate: string;
  category: 'ancient' | 'museum' | 'islamic' | 'coptic' | 'beach' | 'nature' | 'modern';
  summaryAr: string;
  summaryEn: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
  lat: number;
  lng: number;
  visitHours: number;
  hoursAr: string;
  hoursEn: string;
  tipsAr: string;
  tipsEn: string;
  interests: string[];
  ticketUrl?: string;
  featured?: boolean;
};

export type PriceSeed = {
  placeSlug: string;
  labelAr?: string;
  labelEn?: string;
  audience: 'egyptian' | 'egyptian_student' | 'foreign' | 'foreign_student' | 'arab' | 'resident';
  amount: number;
  currency?: string;
  status: 'official' | 'reported' | 'estimate';
  sourceName: string;
  sourceUrl: string;
  verifiedAt: string;
  notesAr?: string;
  notesEn?: string;
};

export type QuizSeed = {
  level: 'easy' | 'medium' | 'hard';
  type: 'mcq' | 'tf';
  category: string;
  qAr: string;
  qEn: string;
  options: [string, string][]; // [ar, en]
  correct: number;
  exAr: string;
  exEn: string;
};
