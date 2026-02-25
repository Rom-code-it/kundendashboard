import { create } from 'zustand';
import type { Customer, CustomerFormData, ColumnId } from '@/types/customer';
import { StorageService } from '@/services/storage';
import { generateId, nowIso, reorderArray } from '@/utils/helpers';

interface CustomerState {
  // Data
  customers: Customer[];

  // UI state
  expandedCardId: string | null;
  isCreateModalOpen: boolean;
  editingCustomerId: string | null;
  showArchived: boolean;

  // Data actions
  loadCustomers: () => void;
  addCustomer: (data: CustomerFormData) => void;
  updateCustomer: (id: string, data: Partial<CustomerFormData>) => void;
  deleteCustomer: (id: string) => void;
  archiveCustomer: (id: string) => void;
  restoreCustomer: (id: string) => void;
  moveCustomer: (id: string, toColumnId: ColumnId) => void;
  reorderCustomerInColumn: (columnId: ColumnId, fromIndex: number, toIndex: number) => void;

  // UI actions
  setExpandedCardId: (id: string | null) => void;
  openCreateModal: () => void;
  openEditModal: (id: string) => void;
  closeModal: () => void;
  toggleShowArchived: () => void;
}

export const useCustomerStore = create<CustomerState>((set, get) => ({
  customers: [],
  expandedCardId: null,
  isCreateModalOpen: false,
  editingCustomerId: null,
  showArchived: false,

  // --- Data Actions ---

  loadCustomers: () => {
    const customers = StorageService.loadCustomers();
    set({ customers });
  },

  addCustomer: (data) => {
    const now = nowIso();
    const customer: Customer = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    const customers = [...get().customers, customer];
    set({ customers });
    StorageService.saveCustomers(customers);
  },

  updateCustomer: (id, data) => {
    const customers = get().customers.map((c) =>
      c.id === id ? { ...c, ...data, updatedAt: nowIso() } : c
    );
    set({ customers });
    StorageService.saveCustomers(customers);
  },

  deleteCustomer: (id) => {
    const customers = get().customers.filter((c) => c.id !== id);
    set({ customers });
    StorageService.saveCustomers(customers);
    // Close expanded card if it was the deleted one
    if (get().expandedCardId === id) set({ expandedCardId: null });
  },

  archiveCustomer: (id) => {
    const customers = get().customers.map((c) =>
      c.id === id ? { ...c, archived: true, updatedAt: nowIso() } : c
    );
    set({ customers });
    StorageService.saveCustomers(customers);
    if (get().expandedCardId === id) set({ expandedCardId: null });
  },

  restoreCustomer: (id) => {
    const customers = get().customers.map((c) =>
      c.id === id ? { ...c, archived: false, updatedAt: nowIso() } : c
    );
    set({ customers });
    StorageService.saveCustomers(customers);
  },

  moveCustomer: (id, toColumnId) => {
    const customers = get().customers.map((c) =>
      c.id === id ? { ...c, columnId: toColumnId, updatedAt: nowIso() } : c
    );
    set({ customers });
    StorageService.saveCustomers(customers);
  },

  reorderCustomerInColumn: (columnId, fromIndex, toIndex) => {
    const all = get().customers;
    // Split: cards in this column (in order) + the rest
    const inColumn = all.filter((c) => c.columnId === columnId);
    const reordered = reorderArray(inColumn, fromIndex, toIndex);
    // Re-merge: preserve relative order of other columns by reconstructing
    // the flat array with the reordered column cards in their original positions
    const columnIndices = all
      .map((c, i) => (c.columnId === columnId ? i : -1))
      .filter((i) => i !== -1);
    const merged = [...all];
    columnIndices.forEach((originalIndex, reorderPos) => {
      merged[originalIndex] = reordered[reorderPos];
    });
    set({ customers: merged });
    StorageService.saveCustomers(merged);
  },

  // --- UI Actions ---

  setExpandedCardId: (id) => set({ expandedCardId: id }),

  openCreateModal: () =>
    set({ isCreateModalOpen: true, editingCustomerId: null }),

  openEditModal: (id) =>
    set({ isCreateModalOpen: false, editingCustomerId: id }),

  closeModal: () =>
    set({ isCreateModalOpen: false, editingCustomerId: null }),

  toggleShowArchived: () =>
    set((state) => ({ showArchived: !state.showArchived })),
}));
