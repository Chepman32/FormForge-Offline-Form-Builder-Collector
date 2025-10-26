/**
 * UI Store
 * Manages global UI state, modals, toasts, and navigation state
 */

import {create} from 'zustand';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

interface Modal {
  id: string;
  type: string;
  props?: any;
}

interface UIState {
  // Toast notifications
  toasts: Toast[];
  showToast: (toast: Omit<Toast, 'id'>) => void;
  hideToast: (id: string) => void;

  // Modals
  modals: Modal[];
  openModal: (modal: Omit<Modal, 'id'>) => void;
  closeModal: (id: string) => void;
  closeAllModals: () => void;

  // Loading states
  globalLoading: boolean;
  setGlobalLoading: (loading: boolean) => void;

  // Bottom sheet
  bottomSheetOpen: boolean;
  bottomSheetContent: React.ReactNode | null;
  openBottomSheet: (content: React.ReactNode) => void;
  closeBottomSheet: () => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Filter
  activeFilter: string | null;
  setActiveFilter: (filter: string | null) => void;

  // Selection mode
  selectionMode: boolean;
  selectedItems: string[];
  toggleSelectionMode: () => void;
  toggleItemSelection: (id: string) => void;
  clearSelection: () => void;
  selectAll: (ids: string[]) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  // Toasts
  toasts: [],
  showToast: (toast) => {
    const id = Date.now().toString();
    const newToast = {...toast, id};
    set((state) => ({toasts: [...state.toasts, newToast]}));

    // Auto-hide after duration
    const duration = toast.duration || 3000;
    setTimeout(() => {
      get().hideToast(id);
    }, duration);
  },
  hideToast: (id) => {
    set((state) => ({toasts: state.toasts.filter((t) => t.id !== id)}));
  },

  // Modals
  modals: [],
  openModal: (modal) => {
    const id = Date.now().toString();
    const newModal = {...modal, id};
    set((state) => ({modals: [...state.modals, newModal]}));
  },
  closeModal: (id) => {
    set((state) => ({modals: state.modals.filter((m) => m.id !== id)}));
  },
  closeAllModals: () => {
    set({modals: []});
  },

  // Loading
  globalLoading: false,
  setGlobalLoading: (loading) => {
    set({globalLoading: loading});
  },

  // Bottom sheet
  bottomSheetOpen: false,
  bottomSheetContent: null,
  openBottomSheet: (content) => {
    set({bottomSheetOpen: true, bottomSheetContent: content});
  },
  closeBottomSheet: () => {
    set({bottomSheetOpen: false, bottomSheetContent: null});
  },

  // Search
  searchQuery: '',
  setSearchQuery: (query) => {
    set({searchQuery: query});
  },

  // Filter
  activeFilter: null,
  setActiveFilter: (filter) => {
    set({activeFilter: filter});
  },

  // Selection
  selectionMode: false,
  selectedItems: [],
  toggleSelectionMode: () => {
    set((state) => ({
      selectionMode: !state.selectionMode,
      selectedItems: !state.selectionMode ? [] : state.selectedItems,
    }));
  },
  toggleItemSelection: (id) => {
    set((state) => {
      const isSelected = state.selectedItems.includes(id);
      return {
        selectedItems: isSelected
          ? state.selectedItems.filter((i) => i !== id)
          : [...state.selectedItems, id],
      };
    });
  },
  clearSelection: () => {
    set({selectedItems: [], selectionMode: false});
  },
  selectAll: (ids) => {
    set({selectedItems: ids});
  },
}));
