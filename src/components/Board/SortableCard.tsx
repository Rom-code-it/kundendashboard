import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Customer } from '@/types/customer';
import { CustomerCard } from '@/components/Card/CustomerCard';

interface SortableCardProps {
  customer: Customer;
}

// Thin DnD wrapper – keeps DnD concerns out of CustomerCard
export function SortableCard({ customer }: SortableCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: customer.id });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        // 0.4 opacity on original while drag overlay is shown = "lift" effect
        opacity: isDragging ? 0.4 : 1,
      }}
      {...attributes}
      {...listeners}
    >
      <CustomerCard customer={customer} />
    </div>
  );
}
