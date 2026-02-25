import type { Column } from '@/types/customer';
import { COLUMN_IDS, type ColumnId } from '@/types/customer';

// Central column configuration – accentColor maps to tailwind.config.ts colors
export const COLUMNS: Column[] = [
  { id: COLUMN_IDS.POTENZIALE, title: 'Potenziale', accentColor: 'column-pink', order: 0 },
  { id: COLUMN_IDS.IN_TERMIN, title: 'In Termin', accentColor: 'column-yellow', order: 1 },
  { id: COLUMN_IDS.KUNDE, title: 'Kunde', accentColor: 'column-blue', order: 2 },
  { id: COLUMN_IDS.ABGESTORBEN, title: 'Abgestorben', accentColor: 'column-gray', order: 3 },
];

// Arbitrary Tailwind values prevent purge issues without a safelist
export const COLUMN_BORDER_CLASSES: Record<ColumnId, string> = {
  [COLUMN_IDS.POTENZIALE]: 'border-l-[#FF6B9D]',
  [COLUMN_IDS.IN_TERMIN]: 'border-l-[#FFB800]',
  [COLUMN_IDS.KUNDE]: 'border-l-[#0071E3]',
  [COLUMN_IDS.ABGESTORBEN]: 'border-l-[#6E6E73]',
};

export const COLUMN_HEADER_COLORS: Record<ColumnId, string> = {
  [COLUMN_IDS.POTENZIALE]: 'bg-[#FF6B9D]',
  [COLUMN_IDS.IN_TERMIN]: 'bg-[#FFB800]',
  [COLUMN_IDS.KUNDE]: 'bg-[#0071E3]',
  [COLUMN_IDS.ABGESTORBEN]: 'bg-[#6E6E73]',
};

export const STORAGE_KEY = 'kundendashboard_customers' as const;
