import { useRef, useState, useEffect } from 'react';
import type { Customer } from '@/types/customer';
import { useCustomers } from '@/hooks/useCustomers';

interface CardMenuProps {
  customer: Customer;
}

export function CardMenu({ customer }: CardMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { deleteCustomer, archiveCustomer, restoreCustomer, openEditModal } =
    useCustomers();

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handleMouseDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [isOpen]);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen((prev) => !prev);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    openEditModal(customer.id);
  };

  const handleArchive = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    archiveCustomer(customer.id);
  };

  const handleRestore = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    restoreCustomer(customer.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    if (window.confirm(`Kontakt "${customer.name}" wirklich löschen?`)) {
      deleteCustomer(customer.id);
    }
  };

  return (
    <div ref={menuRef} className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={handleToggle}
        className="p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100
          transition-colors duration-fast focus-visible:outline-none"
        aria-label="Aktionen"
      >
        {/* 3-dot icon */}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <circle cx="8" cy="3" r="1.5" />
          <circle cx="8" cy="8" r="1.5" />
          <circle cx="8" cy="13" r="1.5" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-full mt-1 z-20 min-w-[140px]
            bg-white rounded-xl shadow-card-hover border border-gray-100 py-1"
        >
          <button
            onClick={handleEdit}
            className="w-full text-left px-3 py-2 text-sm text-gray-700
              hover:bg-gray-50 transition-colors duration-fast"
          >
            Bearbeiten
          </button>

          {customer.archived ? (
            <button
              onClick={handleRestore}
              className="w-full text-left px-3 py-2 text-sm text-gray-700
                hover:bg-gray-50 transition-colors duration-fast"
            >
              Wiederherstellen
            </button>
          ) : (
            <button
              onClick={handleArchive}
              className="w-full text-left px-3 py-2 text-sm text-gray-700
                hover:bg-gray-50 transition-colors duration-fast"
            >
              Archivieren
            </button>
          )}

          <hr className="my-1 border-gray-100" />

          <button
            onClick={handleDelete}
            className="w-full text-left px-3 py-2 text-sm text-red-600
              hover:bg-red-50 transition-colors duration-fast"
          >
            Löschen
          </button>
        </div>
      )}
    </div>
  );
}
