import type { Customer } from '@/types/customer';
import { COLUMN_BORDER_CLASSES } from '@/constants/columns';
import { useCustomers } from '@/hooks/useCustomers';
import { CustomerDetail } from '@/components/Card/CustomerDetail';
import { CardMenu } from '@/components/Card/CardMenu';

interface CustomerCardProps {
  customer: Customer;
  isDragOverlay?: boolean;
}

export function CustomerCard({ customer, isDragOverlay = false }: CustomerCardProps) {
  const { expandedCardId, setExpandedCardId } = useCustomers();
  const isExpanded = expandedCardId === customer.id;

  const handleCardClick = () => {
    if (customer.archived) return; // archived cards are view-only, no expand toggle via click
    setExpandedCardId(isExpanded ? null : customer.id);
  };

  return (
    <div
      onClick={handleCardClick}
      data-dragging={isDragOverlay ? 'true' : undefined}
      className={[
        'bg-card-bg rounded-card shadow-card border-l-4 px-3 py-2.5',
        'transition-shadow duration-fast select-none',
        COLUMN_BORDER_CLASSES[customer.columnId],
        customer.archived ? 'opacity-50 grayscale' : 'cursor-pointer hover:shadow-card-hover',
        isDragOverlay ? 'rotate-1 shadow-card-hover' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Card header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-gray-900 truncate">{customer.name}</p>
          {customer.source && (
            <p className="text-xs text-gray-500 mt-0.5 truncate">{customer.source}</p>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {customer.nextAppointment && !isExpanded && (
            <span className="text-blue-500 text-sm" title="Termin vorhanden">
              📅
            </span>
          )}
          <CardMenu customer={customer} />
        </div>
      </div>

      {/* Expanded details – rendered inline, no modal */}
      {isExpanded && <CustomerDetail customer={customer} />}
    </div>
  );
}
