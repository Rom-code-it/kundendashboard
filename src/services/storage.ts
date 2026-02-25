// SWAP-POINT: Replace this file with an API implementation that exports
// the same StorageService interface – all other files remain unchanged.

import type { Customer } from '@/types/customer';
import { STORAGE_KEY } from '@/constants/columns';
import { isValidColumnId } from '@/utils/helpers';

// Internal type guard – avoids `any`
function isCustomer(value: unknown): value is Customer {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v['id'] === 'string' &&
    typeof v['name'] === 'string' &&
    typeof v['columnId'] === 'string' &&
    isValidColumnId(v['columnId']) &&
    typeof v['createdAt'] === 'string' &&
    typeof v['updatedAt'] === 'string' &&
    typeof v['archived'] === 'boolean'
  );
}

export const StorageService = {
  loadCustomers(): Customer[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(isCustomer);
    } catch {
      console.warn('StorageService: Failed to load customers'); // TODO: remove
      return [];
    }
  },

  saveCustomers(customers: Customer[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
    } catch {
      console.warn('StorageService: Failed to save customers'); // TODO: remove
    }
  },

  clearAll(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};
