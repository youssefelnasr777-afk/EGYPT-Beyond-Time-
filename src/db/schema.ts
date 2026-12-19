import { pgTable, serial, text, integer, boolean, jsonb, timestamp, numeric, doublePrecision, uniqueIndex, index, date } from 'drizzle-orm/pg-core';

export type Source = { title: string; url: string };
export type Localized = { ar: string; en: string };

export const admins = pgTable('admins', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  passwordHash: text('password_hash').notNull(),
  role: text('role').notNull().default('editor'), // 'admin' | 'editor'
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  lastLoginAt: timestamp('last_login_at', { withTimezone: true }),
});

/** Generic bilingual content: civilization topics, timeline eras, culture, modern Egypt, relations, governorates, gallery, guide sections. */
export const contentItems = pgTable(
  'content_items',
  {
    id: serial('id').primaryKey(),
    collection: text('collection').notNull(),
    slug: text('slug').notNull(),
    titleAr: text('title_ar').notNull(),
    titleEn: text('title_en').notNull(),
    subtitleAr: text('subtitle_ar').notNull().default(''),
    subtitleEn: text('subtitle_en').notNull().default(''),
    summaryAr: text('summary_ar').notNull().default(''),
    summaryEn: text('summary_en').notNull().default(''),
    bodyAr: text('body_ar').notNull().default(''),
    bodyEn: text('body_en').notNull().default(''),
    image: text('image').notNull().default(''),
    category: text('category').notNull().default(''),
    sortOrder: integer('sort_order').notNull().default(0),
    data: jsonb('data').$type<Record<string, unknown>>().notNull().default({}),
    sources: jsonb('sources').$type<Source[]>().notNull().default([]),
    published: boolean('published').notNull().default(true),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex('content_collection_slug').on(t.collection, t.slug), index('content_collection').on(t.collection)],
);

export const places = pgTable('places', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  nameAr: text('name_ar').notNull(),
  nameEn: text('name_en').notNull(),
  city: text('city').notNull(), // city key used by the trip planner
  governorate: text('governorate').notNull(), // ISO 3166-2 code e.g. EG-GZ
  category: text('category').notNull(), // ancient | museum | islamic | coptic | beach | nature | modern
  summaryAr: text('summary_ar').notNull(),
  summaryEn: text('summary_en').notNull(),
  descriptionAr: text('description_ar').notNull().default(''),
  descriptionEn: text('description_en').notNull().default(''),
  image: text('image').notNull().default(''),
  lat: doublePrecision('lat').notNull(),
  lng: doublePrecision('lng').notNull(),
  visitHours: doublePrecision('visit_hours').notNull().default(2),
  hoursAr: text('hours_ar').notNull().default(''),
  hoursEn: text('hours_en').notNull().default(''),
  tipsAr: text('tips_ar').notNull().default(''),
  tipsEn: text('tips_en').notNull().default(''),
  interests: jsonb('interests').$type<string[]>().notNull().default([]),
  ticketUrl: text('ticket_url').notNull().default(''),
  featured: boolean('featured').notNull().default(false),
  sortOrder: integer('sort_order').notNull().default(0),
  published: boolean('published').notNull().default(true),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const ticketPrices = pgTable('ticket_prices', {
  id: serial('id').primaryKey(),
  placeSlug: text('place_slug').notNull(),
  labelAr: text('label_ar').notNull().default(''),
  labelEn: text('label_en').notNull().default(''),
  audience: text('audience').notNull(), // egyptian | egyptian_student | foreign | foreign_student | arab | resident
  amount: numeric('amount', { precision: 10, scale: 2 }).notNull(),
  currency: text('currency').notNull().default('EGP'),
  status: text('status').notNull().default('official'), // official | reported | estimate
  sourceName: text('source_name').notNull().default(''),
  sourceUrl: text('source_url').notNull().default(''),
  verifiedAt: date('verified_at').notNull(),
  notesAr: text('notes_ar').notNull().default(''),
  notesEn: text('notes_en').notNull().default(''),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const quizQuestions = pgTable('quiz_questions', {
  id: serial('id').primaryKey(),
  level: text('level').notNull(), // easy | medium | hard
  type: text('type').notNull(), // mcq | tf
  category: text('category').notNull().default('general'),
  questionAr: text('question_ar').notNull(),
  questionEn: text('question_en').notNull(),
  options: jsonb('options').$type<{ ar: string; en: string }[]>().notNull(),
  correctIndex: integer('correct_index').notNull(),
  explanationAr: text('explanation_ar').notNull().default(''),
  explanationEn: text('explanation_en').notNull().default(''),
  published: boolean('published').notNull().default(true),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const settings = pgTable('settings', {
  key: text('key').primaryKey(),
  value: jsonb('value').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const auditLog = pgTable('audit_log', {
  id: serial('id').primaryKey(),
  adminEmail: text('admin_email').notNull(),
  action: text('action').notNull(),
  entity: text('entity').notNull(),
  entityId: text('entity_id').notNull().default(''),
  summary: text('summary').notNull().default(''),
  at: timestamp('at', { withTimezone: true }).defaultNow().notNull(),
});

export const rateLimits = pgTable('rate_limits', {
  key: text('key').primaryKey(),
  windowStart: timestamp('window_start', { withTimezone: true }).notNull(),
  count: integer('count').notNull().default(0),
});
