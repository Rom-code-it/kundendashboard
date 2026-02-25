import { COLUMN_IDS, type ColumnId } from '@/types/customer';

// Pure utility functions – no side effects, no state

export function generateId(): string {
  return crypto.randomUUID();
}

export function nowIso(): string {
  return new Date().toISOString();
}

export function formatDate(isoString: string | undefined): string {
  if (!isoString) return '–';
  return new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(isoString));
}

export function formatDateTime(isoString: string | undefined): string {
  if (!isoString) return '–';
  return new Intl.DateTimeFormat('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoString));
}

export function isValidColumnId(value: unknown): value is ColumnId {
  return Object.values(COLUMN_IDS).includes(value as ColumnId);
}

export function reorderArray<T>(array: T[], fromIndex: number, toIndex: number): T[] {
  const result = [...array];
  const [removed] = result.splice(fromIndex, 1);
  result.splice(toIndex, 0, removed);
  return result;
}
