/**
 * Database Queries
 * Reusable query functions for database operations
 */

import {eq, desc, and, like, sql} from 'drizzle-orm';
import {db} from './connection';
import * as schema from './schema';
import {nanoid} from 'nanoid';

// ============ Forms ============

export const formQueries = {
  getAll: async () => {
    return await db.select().from(schema.forms).orderBy(desc(schema.forms.updatedAt));
  },

  getById: async (id: string) => {
    const result = await db.select().from(schema.forms).where(eq(schema.forms.id, id));
    return result[0];
  },

  getByCategory: async (categoryId: string) => {
    return await db
      .select()
      .from(schema.forms)
      .where(eq(schema.forms.categoryId, categoryId))
      .orderBy(desc(schema.forms.updatedAt));
  },

  getTemplates: async () => {
    return await db
      .select()
      .from(schema.forms)
      .where(eq(schema.forms.isTemplate, true))
      .orderBy(desc(schema.forms.createdAt));
  },

  search: async (query: string) => {
    return await db
      .select()
      .from(schema.forms)
      .where(like(schema.forms.title, `%${query}%`))
      .orderBy(desc(schema.forms.updatedAt));
  },

  create: async (data: schema.NewForm) => {
    const form = {
      id: nanoid(),
      ...data,
    };
    await db.insert(schema.forms).values(form);
    return form;
  },

  update: async (id: string, data: Partial<schema.NewForm>) => {
    await db
      .update(schema.forms)
      .set({...data, updatedAt: new Date()})
      .where(eq(schema.forms.id, id));
  },

  delete: async (id: string) => {
    await db.delete(schema.forms).where(eq(schema.forms.id, id));
  },

  duplicate: async (id: string) => {
    const original = await formQueries.getById(id);
    if (!original) throw new Error('Form not found');

    const newFormId = nanoid();
    const fields = await fieldQueries.getByFormId(id);

    await db.insert(schema.forms).values({
      ...original,
      id: newFormId,
      title: `${original.title} (Copy)`,
      isTemplate: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    for (const field of fields) {
      await db.insert(schema.formFields).values({
        ...field,
        id: nanoid(),
        formId: newFormId,
      });
    }

    return newFormId;
  },
};

// ============ Form Fields ============

export const fieldQueries = {
  getByFormId: async (formId: string) => {
    return await db
      .select()
      .from(schema.formFields)
      .where(eq(schema.formFields.formId, formId))
      .orderBy(schema.formFields.order);
  },

  getById: async (id: string) => {
    const result = await db.select().from(schema.formFields).where(eq(schema.formFields.id, id));
    return result[0];
  },

  create: async (data: schema.NewFormField) => {
    const field = {
      id: nanoid(),
      ...data,
    };
    await db.insert(schema.formFields).values(field);
    return field;
  },

  update: async (id: string, data: Partial<schema.NewFormField>) => {
    await db.update(schema.formFields).set(data).where(eq(schema.formFields.id, id));
  },

  delete: async (id: string) => {
    await db.delete(schema.formFields).where(eq(schema.formFields.id, id));
  },

  reorder: async (fields: Array<{id: string; order: number}>) => {
    for (const field of fields) {
      await db
        .update(schema.formFields)
        .set({order: field.order})
        .where(eq(schema.formFields.id, field.id));
    }
  },
};

// ============ Responses ============

export const responseQueries = {
  getByFormId: async (formId: string) => {
    return await db
      .select()
      .from(schema.responses)
      .where(eq(schema.responses.formId, formId))
      .orderBy(desc(schema.responses.submittedAt));
  },

  getById: async (id: string) => {
    const result = await db.select().from(schema.responses).where(eq(schema.responses.id, id));
    return result[0];
  },

  getWithValues: async (responseId: string) => {
    const response = await responseQueries.getById(responseId);
    const values = await db
      .select()
      .from(schema.fieldValues)
      .where(eq(schema.fieldValues.responseId, responseId));

    return {
      ...response,
      values,
    };
  },

  create: async (data: schema.NewResponse) => {
    const response = {
      id: nanoid(),
      ...data,
    };
    await db.insert(schema.responses).values(response);
    return response;
  },

  update: async (id: string, data: Partial<schema.NewResponse>) => {
    await db.update(schema.responses).set(data).where(eq(schema.responses.id, id));
  },

  delete: async (id: string) => {
    await db.delete(schema.responses).where(eq(schema.responses.id, id));
  },

  getCount: async (formId: string) => {
    const result = await db
      .select({count: sql<number>`count(*)`})
      .from(schema.responses)
      .where(eq(schema.responses.formId, formId));
    return result[0]?.count || 0;
  },
};

// ============ Field Values ============

export const valueQueries = {
  create: async (data: schema.NewFieldValue) => {
    const value = {
      id: nanoid(),
      ...data,
    };
    await db.insert(schema.fieldValues).values(value);
    return value;
  },

  update: async (id: string, data: Partial<schema.NewFieldValue>) => {
    await db.update(schema.fieldValues).set(data).where(eq(schema.fieldValues.id, id));
  },

  delete: async (id: string) => {
    await db.delete(schema.fieldValues).where(eq(schema.fieldValues.id, id));
  },
};

// ============ Categories ============

export const categoryQueries = {
  getAll: async () => {
    return await db.select().from(schema.categories).orderBy(schema.categories.order);
  },

  getById: async (id: string) => {
    const result = await db.select().from(schema.categories).where(eq(schema.categories.id, id));
    return result[0];
  },

  create: async (data: schema.NewCategory) => {
    const category = {
      id: nanoid(),
      ...data,
    };
    await db.insert(schema.categories).values(category);
    return category;
  },

  update: async (id: string, data: Partial<schema.NewCategory>) => {
    await db.update(schema.categories).set(data).where(eq(schema.categories.id, id));
  },

  delete: async (id: string) => {
    await db.delete(schema.categories).where(eq(schema.categories.id, id));
  },
};

// ============ Preferences ============

export const preferenceQueries = {
  get: async (key: string) => {
    const result = await db.select().from(schema.preferences).where(eq(schema.preferences.key, key));
    return result[0]?.value;
  },

  set: async (key: string, value: string) => {
    const existing = await db.select().from(schema.preferences).where(eq(schema.preferences.key, key));

    if (existing.length > 0) {
      await db
        .update(schema.preferences)
        .set({value, updatedAt: new Date()})
        .where(eq(schema.preferences.key, key));
    } else {
      await db.insert(schema.preferences).values({
        id: nanoid(),
        key,
        value,
      });
    }
  },
};
