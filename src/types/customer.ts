// Foundation types – all other files depend on this

export const COLUMN_IDS = {
  POTENZIALE: 'potenziale',
  IN_TERMIN: 'in-termin',
  KUNDE: 'kunde',
  ABGESTORBEN: 'abgestorben',
} as const;

export type ColumnId = (typeof COLUMN_IDS)[keyof typeof COLUMN_IDS];

export interface Customer {
  id: string;
  name: string;
  age?: number;
  job?: string;
  source?: string;
  notes?: string;
  phone?: string;
  email?: string;
  nextAppointment?: string; // ISO date string
  columnId: ColumnId;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  archived: boolean;
}

// Used in form – no system-generated fields
export type CustomerFormData = Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>;

export interface Column {
  id: ColumnId;
  title: string;
  accentColor: string; // Tailwind color key, e.g. 'column-pink'
  order: number;
}
