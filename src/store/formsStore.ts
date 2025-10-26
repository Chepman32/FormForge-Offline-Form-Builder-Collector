/**
 * Forms Store
 * Manages forms, fields, and related state
 */

import {create} from 'zustand';
import {Form, FormField, formQueries, fieldQueries} from '@db';

interface FormsState {
  forms: Form[];
  currentForm: Form | null;
  currentFields: FormField[];
  isLoading: boolean;
  error: string | null;

  // Actions
  loadForms: () => Promise<void>;
  loadFormById: (id: string) => Promise<void>;
  loadFieldsByFormId: (formId: string) => Promise<void>;
  createForm: (form: Partial<Form>) => Promise<string>;
  updateForm: (id: string, data: Partial<Form>) => Promise<void>;
  deleteForm: (id: string) => Promise<void>;
  duplicateForm: (id: string) => Promise<string>;
  searchForms: (query: string) => Promise<void>;
  filterByCategory: (categoryId: string) => Promise<void>;

  // Field actions
  createField: (field: Partial<FormField>) => Promise<void>;
  updateField: (id: string, data: Partial<FormField>) => Promise<void>;
  deleteField: (id: string) => Promise<void>;
  reorderFields: (fields: Array<{id: string; order: number}>) => Promise<void>;

  // UI state
  setCurrentForm: (form: Form | null) => void;
  clearError: () => void;
}

export const useFormsStore = create<FormsState>((set, get) => ({
  forms: [],
  currentForm: null,
  currentFields: [],
  isLoading: false,
  error: null,

  loadForms: async () => {
    try {
      set({isLoading: true, error: null});
      const forms = await formQueries.getAll();
      set({forms, isLoading: false});
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
    }
  },

  loadFormById: async (id: string) => {
    try {
      set({isLoading: true, error: null});
      const form = await formQueries.getById(id);
      const fields = await fieldQueries.getByFormId(id);
      set({currentForm: form, currentFields: fields, isLoading: false});
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
    }
  },

  loadFieldsByFormId: async (formId: string) => {
    try {
      const fields = await fieldQueries.getByFormId(formId);
      set({currentFields: fields});
    } catch (error) {
      set({error: (error as Error).message});
    }
  },

  createForm: async (formData: Partial<Form>) => {
    try {
      set({isLoading: true, error: null});
      const form = await formQueries.create(formData as any);
      const updatedForms = await formQueries.getAll();
      set({forms: updatedForms, isLoading: false});
      return form.id;
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
      throw error;
    }
  },

  updateForm: async (id: string, data: Partial<Form>) => {
    try {
      set({isLoading: true, error: null});
      await formQueries.update(id, data);
      const updatedForms = await formQueries.getAll();
      set({forms: updatedForms, isLoading: false});

      if (get().currentForm?.id === id) {
        const updatedForm = await formQueries.getById(id);
        set({currentForm: updatedForm});
      }
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
    }
  },

  deleteForm: async (id: string) => {
    try {
      set({isLoading: true, error: null});
      await formQueries.delete(id);
      const updatedForms = await formQueries.getAll();
      set({forms: updatedForms, isLoading: false});

      if (get().currentForm?.id === id) {
        set({currentForm: null, currentFields: []});
      }
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
    }
  },

  duplicateForm: async (id: string) => {
    try {
      set({isLoading: true, error: null});
      const newFormId = await formQueries.duplicate(id);
      const updatedForms = await formQueries.getAll();
      set({forms: updatedForms, isLoading: false});
      return newFormId;
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
      throw error;
    }
  },

  searchForms: async (query: string) => {
    try {
      set({isLoading: true, error: null});
      const forms = await formQueries.search(query);
      set({forms, isLoading: false});
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
    }
  },

  filterByCategory: async (categoryId: string) => {
    try {
      set({isLoading: true, error: null});
      const forms = await formQueries.getByCategory(categoryId);
      set({forms, isLoading: false});
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
    }
  },

  createField: async (fieldData: Partial<FormField>) => {
    try {
      const field = await fieldQueries.create(fieldData as any);
      const updatedFields = await fieldQueries.getByFormId(fieldData.formId!);
      set({currentFields: updatedFields});
    } catch (error) {
      set({error: (error as Error).message});
    }
  },

  updateField: async (id: string, data: Partial<FormField>) => {
    try {
      await fieldQueries.update(id, data);
      if (get().currentForm) {
        const updatedFields = await fieldQueries.getByFormId(get().currentForm!.id);
        set({currentFields: updatedFields});
      }
    } catch (error) {
      set({error: (error as Error).message});
    }
  },

  deleteField: async (id: string) => {
    try {
      await fieldQueries.delete(id);
      if (get().currentForm) {
        const updatedFields = await fieldQueries.getByFormId(get().currentForm!.id);
        set({currentFields: updatedFields});
      }
    } catch (error) {
      set({error: (error as Error).message});
    }
  },

  reorderFields: async (fields: Array<{id: string; order: number}>) => {
    try {
      await fieldQueries.reorder(fields);
      if (get().currentForm) {
        const updatedFields = await fieldQueries.getByFormId(get().currentForm!.id);
        set({currentFields: updatedFields});
      }
    } catch (error) {
      set({error: (error as Error).message});
    }
  },

  setCurrentForm: (form: Form | null) => {
    set({currentForm: form});
  },

  clearError: () => {
    set({error: null});
  },
}));
