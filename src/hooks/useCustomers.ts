import { useMemo } from 'react';
import { useCustomerStore } from '@/store/customerStore';
import type { ColumnId, Customer } from '@/types/customer';

// Thin selector layer – components import from here, not directly from the store.
// This isolates components from store shape changes.

export function useCustomers() {
  const customers = useCustomerStore((s) => s.customers);
  const showArchived = useCustomerStore((s) => s.showArchived);
  const expandedCardId = useCustomerStore((s) => s.expandedCardId);
  const isCreateModalOpen = useCustomerStore((s) => s.isCreateModalOpen);
  const editingCustomerId = useCustomerStore((s) => s.editingCustomerId);

  // Actions
  const loadCustomers = useCustomerStore((s) => s.loadCustomers);
  const addCustomer = useCustomerStore((s) => s.addCustomer);
  const updateCustomer = useCustomerStore((s) => s.updateCustomer);
  const deleteCustomer = useCustomerStore((s) => s.deleteCustomer);
  const archiveCustomer = useCustomerStore((s) => s.archiveCustomer);
  const restoreCustomer = useCustomerStore((s) => s.restoreCustomer);
  const moveCustomer = useCustomerStore((s) => s.moveCustomer);
  const reorderCustomerInColumn = useCustomerStore((s) => s.reorderCustomerInColumn);
  const setExpandedCardId = useCustomerStore((s) => s.setExpandedCardId);
  const openCreateModal = useCustomerStore((s) => s.openCreateModal);
  const openEditModal = useCustomerStore((s) => s.openEditModal);
  const closeModal = useCustomerStore((s) => s.closeModal);
  const toggleShowArchived = useCustomerStore((s) => s.toggleShowArchived);

  const customersByColumn = useMemo(() => {
    return (columnId: ColumnId): Customer[] =>
      customers.filter(
        (c) => c.columnId === columnId && (showArchived ? true : !c.archived)
      );
  }, [customers, showArchived]);

  const getCustomerById = useMemo(() => {
    return (id: string): Customer | undefined =>
      customers.find((c) => c.id === id);
  }, [customers]);

  const editingCustomer = useMemo(
    () => (editingCustomerId ? customers.find((c) => c.id === editingCustomerId) : undefined),
    [editingCustomerId, customers]
  );

  return {
    // State
    customers,
    showArchived,
    expandedCardId,
    isCreateModalOpen,
    editingCustomerId,
    editingCustomer,

    // Derived selectors
    customersByColumn,
    getCustomerById,

    // Actions
    loadCustomers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    archiveCustomer,
    restoreCustomer,
    moveCustomer,
    reorderCustomerInColumn,
    setExpandedCardId,
    openCreateModal,
    openEditModal,
    closeModal,
    toggleShowArchived,
  };
}
