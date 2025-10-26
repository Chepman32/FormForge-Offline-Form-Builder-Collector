/**
 * Database Schema - SQLite with Drizzle ORM
 * Defines all tables for offline-first data storage
 */

import {sqliteTable, text, integer, real} from 'drizzle-orm/sqlite-core';
import {sql} from 'drizzle-orm';

// Forms table
export const forms = sqliteTable('forms', {
  id: text('id').primaryKey().notNull(),
  title: text('title').notNull(),
  description: text('description'),
  createdAt: integer('created_at', {mode: 'timestamp'})
    .notNull()
    .default(sql`(strftime('%s', 'now'))`),
  updatedAt: integer('updated_at', {mode: 'timestamp'})
    .notNull()
    .default(sql`(strftime('%s', 'now'))`),
  isTemplate: integer('is_template', {mode: 'boolean'}).default(false),
  backgroundColor: text('background_color'),
  icon: text('icon'),
  categoryId: text('category_id'),
  isPro: integer('is_pro', {mode: 'boolean'}).default(false),
});

// Form fields table
export const formFields = sqliteTable('form_fields', {
  id: text('id').primaryKey().notNull(),
  formId: text('form_id')
    .notNull()
    .references(() => forms.id, {onDelete: 'cascade'}),
  type: text('type').notNull(), // text, number, email, phone, date, time, photo, signature, checkbox, radio, select, rating
  label: text('label').notNull(),
  placeholder: text('placeholder'),
  helpText: text('help_text'),
  defaultValue: text('default_value'),
  order: integer('order').notNull(),
  isRequired: integer('is_required', {mode: 'boolean'}).default(false),
  validation: text('validation'), // JSON string with validation rules
  options: text('options'), // JSON string for select, radio, checkbox options
  settings: text('settings'), // JSON string for field-specific settings
  createdAt: integer('created_at', {mode: 'timestamp'})
    .notNull()
    .default(sql`(strftime('%s', 'now'))`),
});

// Form responses table
export const responses = sqliteTable('responses', {
  id: text('id').primaryKey().notNull(),
  formId: text('form_id')
    .notNull()
    .references(() => forms.id, {onDelete: 'cascade'}),
  submittedAt: integer('submitted_at', {mode: 'timestamp'})
    .notNull()
    .default(sql`(strftime('%s', 'now'))`),
  location: text('location'), // JSON string with GPS coordinates if captured
  deviceInfo: text('device_info'), // JSON string with device metadata
  isComplete: integer('is_complete', {mode: 'boolean'}).default(true),
  notes: text('notes'),
});

// Field values table
export const fieldValues = sqliteTable('field_values', {
  id: text('id').primaryKey().notNull(),
  responseId: text('response_id')
    .notNull()
    .references(() => responses.id, {onDelete: 'cascade'}),
  fieldId: text('field_id')
    .notNull()
    .references(() => formFields.id),
  value: text('value').notNull(), // Stored as string, parsed based on field type
  attachmentPath: text('attachment_path'), // For photos and signatures
  metadata: text('metadata'), // JSON string for additional data
});

// Categories table
export const categories = sqliteTable('categories', {
  id: text('id').primaryKey().notNull(),
  name: text('name').notNull(),
  icon: text('icon'),
  color: text('color'),
  order: integer('order').notNull(),
  createdAt: integer('created_at', {mode: 'timestamp'})
    .notNull()
    .default(sql`(strftime('%s', 'now'))`),
});

// User preferences table
export const preferences = sqliteTable('preferences', {
  id: text('id').primaryKey().notNull(),
  key: text('key').notNull().unique(),
  value: text('value').notNull(),
  updatedAt: integer('updated_at', {mode: 'timestamp'})
    .notNull()
    .default(sql`(strftime('%s', 'now'))`),
});

// Exports history table
export const exports = sqliteTable('exports', {
  id: text('id').primaryKey().notNull(),
  formId: text('form_id').references(() => forms.id),
  type: text('type').notNull(), // csv, json, pdf
  filePath: text('file_path').notNull(),
  responseCount: integer('response_count').notNull(),
  createdAt: integer('created_at', {mode: 'timestamp'})
    .notNull()
    .default(sql`(strftime('%s', 'now'))`),
});

// IAP purchases table
export const purchases = sqliteTable('purchases', {
  id: text('id').primaryKey().notNull(),
  productId: text('product_id').notNull(),
  transactionId: text('transaction_id').notNull(),
  purchaseDate: integer('purchase_date', {mode: 'timestamp'}).notNull(),
  expiryDate: integer('expiry_date', {mode: 'timestamp'}),
  isActive: integer('is_active', {mode: 'boolean'}).default(true),
});

export type Form = typeof forms.$inferSelect;
export type NewForm = typeof forms.$inferInsert;
export type FormField = typeof formFields.$inferSelect;
export type NewFormField = typeof formFields.$inferInsert;
export type Response = typeof responses.$inferSelect;
export type NewResponse = typeof responses.$inferInsert;
export type FieldValue = typeof fieldValues.$inferSelect;
export type NewFieldValue = typeof fieldValues.$inferInsert;
export type Category = typeof categories.$inferSelect;
export type NewCategory = typeof categories.$inferInsert;
export type Preference = typeof preferences.$inferSelect;
export type Export = typeof exports.$inferSelect;
export type Purchase = typeof purchases.$inferSelect;
