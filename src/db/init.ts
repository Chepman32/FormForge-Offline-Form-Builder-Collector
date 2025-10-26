/**
 * Database Initialization
 * Creates tables and seeds initial data
 */

import {db} from './connection';
import {sql} from 'drizzle-orm';
import {nanoid} from 'nanoid';
import * as schema from './schema';

export async function initializeDatabase() {
  try {
    console.log('Initializing database...');

    // Create tables using SQL (Drizzle doesn't auto-migrate for SQLite)
    await db.run(sql`
      CREATE TABLE IF NOT EXISTS forms (
        id TEXT PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        description TEXT,
        created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
        updated_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
        is_template INTEGER DEFAULT 0,
        background_color TEXT,
        icon TEXT,
        category_id TEXT,
        is_pro INTEGER DEFAULT 0
      )
    `);

    await db.run(sql`
      CREATE TABLE IF NOT EXISTS form_fields (
        id TEXT PRIMARY KEY NOT NULL,
        form_id TEXT NOT NULL,
        type TEXT NOT NULL,
        label TEXT NOT NULL,
        placeholder TEXT,
        help_text TEXT,
        default_value TEXT,
        "order" INTEGER NOT NULL,
        is_required INTEGER DEFAULT 0,
        validation TEXT,
        options TEXT,
        settings TEXT,
        created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
        FOREIGN KEY (form_id) REFERENCES forms(id) ON DELETE CASCADE
      )
    `);

    await db.run(sql`
      CREATE TABLE IF NOT EXISTS responses (
        id TEXT PRIMARY KEY NOT NULL,
        form_id TEXT NOT NULL,
        submitted_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
        location TEXT,
        device_info TEXT,
        is_complete INTEGER DEFAULT 1,
        notes TEXT,
        FOREIGN KEY (form_id) REFERENCES forms(id) ON DELETE CASCADE
      )
    `);

    await db.run(sql`
      CREATE TABLE IF NOT EXISTS field_values (
        id TEXT PRIMARY KEY NOT NULL,
        response_id TEXT NOT NULL,
        field_id TEXT NOT NULL,
        value TEXT NOT NULL,
        attachment_path TEXT,
        metadata TEXT,
        FOREIGN KEY (response_id) REFERENCES responses(id) ON DELETE CASCADE,
        FOREIGN KEY (field_id) REFERENCES form_fields(id)
      )
    `);

    await db.run(sql`
      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        icon TEXT,
        color TEXT,
        "order" INTEGER NOT NULL,
        created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now'))
      )
    `);

    await db.run(sql`
      CREATE TABLE IF NOT EXISTS preferences (
        id TEXT PRIMARY KEY NOT NULL,
        key TEXT NOT NULL UNIQUE,
        value TEXT NOT NULL,
        updated_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now'))
      )
    `);

    await db.run(sql`
      CREATE TABLE IF NOT EXISTS exports (
        id TEXT PRIMARY KEY NOT NULL,
        form_id TEXT,
        type TEXT NOT NULL,
        file_path TEXT NOT NULL,
        response_count INTEGER NOT NULL,
        created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
        FOREIGN KEY (form_id) REFERENCES forms(id)
      )
    `);

    await db.run(sql`
      CREATE TABLE IF NOT EXISTS purchases (
        id TEXT PRIMARY KEY NOT NULL,
        product_id TEXT NOT NULL,
        transaction_id TEXT NOT NULL,
        purchase_date INTEGER NOT NULL,
        expiry_date INTEGER,
        is_active INTEGER DEFAULT 1
      )
    `);

    // Create indexes for performance
    await db.run(sql`CREATE INDEX IF NOT EXISTS idx_forms_category ON forms(category_id)`);
    await db.run(sql`CREATE INDEX IF NOT EXISTS idx_fields_form ON form_fields(form_id)`);
    await db.run(sql`CREATE INDEX IF NOT EXISTS idx_responses_form ON responses(form_id)`);
    await db.run(sql`CREATE INDEX IF NOT EXISTS idx_values_response ON field_values(response_id)`);

    // Seed default categories
    await seedDefaultCategories();

    // Seed sample template forms
    await seedTemplatesForms();

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
}

async function seedDefaultCategories() {
  const existingCategories = await db.select().from(schema.categories);

  if (existingCategories.length === 0) {
    const defaultCategories = [
      {id: nanoid(), name: 'Business', icon: 'briefcase', color: '#007AFF', order: 0},
      {id: nanoid(), name: 'Survey', icon: 'clipboard', color: '#5856D6', order: 1},
      {id: nanoid(), name: 'Inspection', icon: 'search', color: '#34C759', order: 2},
      {id: nanoid(), name: 'Feedback', icon: 'star', color: '#FF9500', order: 3},
      {id: nanoid(), name: 'Registration', icon: 'person', color: '#FF3B30', order: 4},
      {id: nanoid(), name: 'Other', icon: 'folder', color: '#8E8E93', order: 5},
    ];

    for (const category of defaultCategories) {
      await db.insert(schema.categories).values(category);
    }
  }
}

async function seedTemplatesForms() {
  const existingForms = await db.select().from(schema.forms);

  if (existingForms.length === 0) {
    const categories = await db.select().from(schema.categories);
    const businessCategory = categories.find(c => c.name === 'Business');
    const surveyCategory = categories.find(c => c.name === 'Survey');

    // Contact Form Template
    const contactFormId = nanoid();
    await db.insert(schema.forms).values({
      id: contactFormId,
      title: 'Contact Information',
      description: 'Collect contact details from customers',
      isTemplate: true,
      icon: 'person-circle',
      backgroundColor: '#007AFF',
      categoryId: businessCategory?.id,
      isPro: false,
    });

    await db.insert(schema.formFields).values([
      {
        id: nanoid(),
        formId: contactFormId,
        type: 'text',
        label: 'Full Name',
        placeholder: 'Enter your full name',
        order: 0,
        isRequired: true,
      },
      {
        id: nanoid(),
        formId: contactFormId,
        type: 'email',
        label: 'Email Address',
        placeholder: 'your@email.com',
        order: 1,
        isRequired: true,
        validation: JSON.stringify({pattern: 'email'}),
      },
      {
        id: nanoid(),
        formId: contactFormId,
        type: 'phone',
        label: 'Phone Number',
        placeholder: '(555) 123-4567',
        order: 2,
        isRequired: false,
      },
      {
        id: nanoid(),
        formId: contactFormId,
        type: 'text',
        label: 'Message',
        placeholder: 'Your message here...',
        order: 3,
        isRequired: false,
        settings: JSON.stringify({multiline: true, numberOfLines: 4}),
      },
    ]);

    // Customer Feedback Template
    const feedbackFormId = nanoid();
    await db.insert(schema.forms).values({
      id: feedbackFormId,
      title: 'Customer Feedback',
      description: 'Gather feedback and ratings',
      isTemplate: true,
      icon: 'star',
      backgroundColor: '#5856D6',
      categoryId: surveyCategory?.id,
      isPro: false,
    });

    await db.insert(schema.formFields).values([
      {
        id: nanoid(),
        formId: feedbackFormId,
        type: 'rating',
        label: 'Overall Satisfaction',
        order: 0,
        isRequired: true,
        settings: JSON.stringify({maxRating: 5}),
      },
      {
        id: nanoid(),
        formId: feedbackFormId,
        type: 'select',
        label: 'How did you hear about us?',
        order: 1,
        isRequired: true,
        options: JSON.stringify(['Social Media', 'Friend', 'Search Engine', 'Advertisement', 'Other']),
      },
      {
        id: nanoid(),
        formId: feedbackFormId,
        type: 'text',
        label: 'Comments',
        placeholder: 'Share your thoughts...',
        order: 2,
        isRequired: false,
        settings: JSON.stringify({multiline: true, numberOfLines: 6}),
      },
      {
        id: nanoid(),
        formId: feedbackFormId,
        type: 'checkbox',
        label: 'Would you recommend us to others?',
        order: 3,
        isRequired: false,
      },
    ]);
  }
}
