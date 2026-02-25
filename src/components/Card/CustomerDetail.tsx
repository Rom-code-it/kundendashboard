import type { Customer } from '@/types/customer';
import { formatDate, formatDateTime } from '@/utils/helpers';

interface CustomerDetailProps {
  customer: Customer;
}

// Label map – no magic strings in JSX
const FIELD_LABELS: Partial<Record<keyof Customer, string>> = {
  phone: 'Telefon',
  email: 'E-Mail',
  job: 'Beruf',
  age: 'Alter',
  source: 'Quelle',
  notes: 'Notizen',
  createdAt: 'Erstellt am',
  updatedAt: 'Zuletzt geändert',
};

type DisplayField = {
  key: keyof Customer;
  value: string;
};

function getDisplayFields(customer: Customer): DisplayField[] {
  const fields: DisplayField[] = [];

  if (customer.phone) fields.push({ key: 'phone', value: customer.phone });
  if (customer.email) fields.push({ key: 'email', value: customer.email });
  if (customer.job) fields.push({ key: 'job', value: customer.job });
  if (customer.age) fields.push({ key: 'age', value: `${customer.age} Jahre` });
  if (customer.source) fields.push({ key: 'source', value: customer.source });
  if (customer.notes) fields.push({ key: 'notes', value: customer.notes });
  fields.push({ key: 'createdAt', value: formatDateTime(customer.createdAt) });
  fields.push({ key: 'updatedAt', value: formatDateTime(customer.updatedAt) });

  return fields;
}

export function CustomerDetail({ customer }: CustomerDetailProps) {
  return (
    <div className="mt-3 space-y-2">
      {/* Next appointment – prominent blue banner */}
      {customer.nextAppointment && (
        <div className="flex items-center gap-2 rounded-lg bg-blue-50 border border-blue-200 px-3 py-2">
          <span className="text-blue-600 text-lg">📅</span>
          <div>
            <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide">
              Nächster Termin
            </p>
            <p className="text-sm font-medium text-blue-900">
              {formatDate(customer.nextAppointment)}
            </p>
          </div>
        </div>
      )}

      {/* Field list – empty fields hidden */}
      <dl className="space-y-1.5">
        {getDisplayFields(customer).map(({ key, value }) => (
          <div key={key} className="flex gap-2">
            <dt className="w-28 shrink-0 text-xs font-medium text-gray-500">
              {FIELD_LABELS[key] ?? key}
            </dt>
            <dd className="text-xs text-gray-800 break-words min-w-0">
              {key === 'notes' ? (
                <span className="whitespace-pre-wrap">{value}</span>
              ) : key === 'email' ? (
                <a
                  href={`mailto:${value}`}
                  className="text-primary hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  {value}
                </a>
              ) : key === 'phone' ? (
                <a
                  href={`tel:${value}`}
                  className="text-primary hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
