import { useEffect } from 'react';
import { useCustomers } from '@/hooks/useCustomers';
import { CustomerForm } from '@/components/Modal/CustomerForm';
import type { CustomerFormData } from '@/types/customer';

export function CreateCustomerModal() {
  const {
    isCreateModalOpen,
    editingCustomer,
    editingCustomerId,
    addCustomer,
    updateCustomer,
    closeModal,
  } = useCustomers();

  const isOpen = isCreateModalOpen || Boolean(editingCustomerId);

  // Close on ESC
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  const handleSubmit = (data: CustomerFormData) => {
    if (editingCustomer) {
      updateCustomer(editingCustomer.id, data);
    } else {
      addCustomer(data);
    }
    closeModal();
  };

  const title = editingCustomer ? 'Kontakt bearbeiten' : 'Neuer Kontakt';

  return (
    /* Portal-like: fixed overlay over entire viewport */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={closeModal} // backdrop click closes
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Modal panel */}
      <div
        className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl
          flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()} // prevent backdrop close on inner click
      >
        {/* Modal header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">{title}</h2>
          <button
            onClick={closeModal}
            className="text-gray-400 hover:text-gray-700 transition-colors duration-fast
              p-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Schließen"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
              <path d="M4.22 4.22a.75.75 0 0 1 1.06 0L9 7.94l3.72-3.72a.75.75 0 1 1 1.06 1.06L10.06 9l3.72 3.72a.75.75 0 1 1-1.06 1.06L9 10.06l-3.72 3.72a.75.75 0 0 1-1.06-1.06L7.94 9 4.22 5.28a.75.75 0 0 1 0-1.06Z" />
            </svg>
          </button>
        </div>

        {/* Scrollable form body */}
        <div className="overflow-y-auto px-5 py-4">
          <CustomerForm
            initialData={editingCustomer}
            onSubmit={handleSubmit}
            onCancel={closeModal}
          />
        </div>
      </div>
    </div>
  );
}
