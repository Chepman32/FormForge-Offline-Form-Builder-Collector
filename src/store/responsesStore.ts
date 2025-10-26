/**
 * Responses Store
 * Manages form responses and field values
 */

import {create} from 'zustand';
import {Response, FieldValue, responseQueries, valueQueries} from '@db';

interface ResponseData extends Response {
  values: FieldValue[];
}

interface ResponsesState {
  responses: Response[];
  currentResponse: ResponseData | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  loadResponsesByFormId: (formId: string) => Promise<void>;
  loadResponseById: (id: string) => Promise<void>;
  createResponse: (response: Partial<Response>) => Promise<string>;
  updateResponse: (id: string, data: Partial<Response>) => Promise<void>;
  deleteResponse: (id: string) => Promise<void>;
  getResponseCount: (formId: string) => Promise<number>;

  // Field value actions
  createFieldValue: (value: Partial<FieldValue>) => Promise<void>;
  updateFieldValue: (id: string, data: Partial<FieldValue>) => Promise<void>;

  // UI state
  setCurrentResponse: (response: ResponseData | null) => void;
  clearError: () => void;
}

export const useResponsesStore = create<ResponsesState>((set, get) => ({
  responses: [],
  currentResponse: null,
  isLoading: false,
  error: null,

  loadResponsesByFormId: async (formId: string) => {
    try {
      set({isLoading: true, error: null});
      const responses = await responseQueries.getByFormId(formId);
      set({responses, isLoading: false});
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
    }
  },

  loadResponseById: async (id: string) => {
    try {
      set({isLoading: true, error: null});
      const response = await responseQueries.getWithValues(id);
      set({currentResponse: response as ResponseData, isLoading: false});
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
    }
  },

  createResponse: async (responseData: Partial<Response>) => {
    try {
      set({isLoading: true, error: null});
      const response = await responseQueries.create(responseData as any);
      set({isLoading: false});
      return response.id;
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
      throw error;
    }
  },

  updateResponse: async (id: string, data: Partial<Response>) => {
    try {
      await responseQueries.update(id, data);
      if (get().currentResponse?.id === id) {
        const updated = await responseQueries.getWithValues(id);
        set({currentResponse: updated as ResponseData});
      }
    } catch (error) {
      set({error: (error as Error).message});
    }
  },

  deleteResponse: async (id: string) => {
    try {
      set({isLoading: true, error: null});
      await responseQueries.delete(id);
      const updatedResponses = get().responses.filter(r => r.id !== id);
      set({responses: updatedResponses, isLoading: false});

      if (get().currentResponse?.id === id) {
        set({currentResponse: null});
      }
    } catch (error) {
      set({error: (error as Error).message, isLoading: false});
    }
  },

  getResponseCount: async (formId: string) => {
    try {
      return await responseQueries.getCount(formId);
    } catch (error) {
      set({error: (error as Error).message});
      return 0;
    }
  },

  createFieldValue: async (valueData: Partial<FieldValue>) => {
    try {
      await valueQueries.create(valueData as any);
      if (get().currentResponse) {
        const updated = await responseQueries.getWithValues(get().currentResponse!.id);
        set({currentResponse: updated as ResponseData});
      }
    } catch (error) {
      set({error: (error as Error).message});
    }
  },

  updateFieldValue: async (id: string, data: Partial<FieldValue>) => {
    try {
      await valueQueries.update(id, data);
      if (get().currentResponse) {
        const updated = await responseQueries.getWithValues(get().currentResponse!.id);
        set({currentResponse: updated as ResponseData});
      }
    } catch (error) {
      set({error: (error as Error).message});
    }
  },

  setCurrentResponse: (response: ResponseData | null) => {
    set({currentResponse: response});
  },

  clearError: () => {
    set({error: null});
  },
}));
