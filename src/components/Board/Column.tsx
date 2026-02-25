import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { Column as ColumnType } from '@/types/customer';
import { COLUMN_HEADER_COLORS } from '@/constants/columns';
import { useCustomers } from '@/hooks/useCustomers';
import { SortableCard } from '@/components/Board/SortableCard';
import { Button } from '@/components/UI/Button';

interface ColumnProps {
  column: ColumnType;
}

export function Column({ column }: ColumnProps) {
  const { customersByColumn, openCreateModal } = useCustomers();
  const cards = customersByColumn(column.id);
  const activeCards = cards.filter((c) => !c.archived);
  const archivedCards = cards.filter((c) => c.archived);

  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div className="flex flex-col w-72 shrink-0">
      {/* Column header */}
      <div
        className={[
          'flex items-center justify-between px-3 py-2 rounded-t-xl',
          COLUMN_HEADER_COLORS[column.id],
        ].join(' ')}
      >
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-white">{column.title}</h2>
          <span className="text-xs bg-white/30 text-white px-1.5 py-0.5 rounded-full">
            {activeCards.length}
          </span>
        </div>
        <button
          onClick={openCreateModal}
          className="text-white/80 hover:text-white transition-colors duration-fast
            p-0.5 rounded focus-visible:outline-none"
          title="Neuer Kontakt"
          aria-label="Neuen Kontakt erstellen"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 2a.75.75 0 0 1 .75.75v4.5h4.5a.75.75 0 0 1 0 1.5h-4.5v4.5a.75.75 0 0 1-1.5 0v-4.5H2.75a.75.75 0 0 1 0-1.5h4.5V2.75A.75.75 0 0 1 8 2Z" />
          </svg>
        </button>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={[
          'flex-1 flex flex-col gap-2 p-2 rounded-b-xl min-h-[120px]',
          'transition-colors duration-fast',
          isOver ? 'bg-gray-200' : 'bg-column-bg',
        ].join(' ')}
      >
        <SortableContext
          items={activeCards.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          {activeCards.map((customer) => (
            <SortableCard key={customer.id} customer={customer} />
          ))}
        </SortableContext>

        {activeCards.length === 0 && (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-xs text-gray-400">Keine Kontakte</p>
          </div>
        )}

        {/* Archived cards shown below active ones – not draggable */}
        {archivedCards.length > 0 && (
          <div className="space-y-2 pt-1 border-t border-dashed border-gray-300">
            {archivedCards.map((customer) => (
              <div key={customer.id} className="pointer-events-auto">
                {/* Archived cards use CustomerCard directly – not sortable */}
                <div className="opacity-50 grayscale">
                  <div className="bg-card-bg rounded-card shadow-card border-l-4 border-l-gray-300 px-3 py-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-gray-900 truncate">{customer.name}</p>
                        {customer.source && (
                          <p className="text-xs text-gray-500 mt-0.5 truncate">{customer.source}</p>
                        )}
                      </div>
                      {/* Import CardMenu lazily to avoid circular dependency issues */}
                      <ArchivedCardActions customerId={customer.id} customerName={customer.name} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick-add button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={openCreateModal}
          className="text-gray-400 hover:text-gray-600 w-full justify-start mt-1"
        >
          + Kontakt hinzufügen
        </Button>
      </div>
    </div>
  );
}

// Small inline component to avoid importing CardMenu in a loop
function ArchivedCardActions({
  customerId,
  customerName,
}: {
  customerId: string;
  customerName: string;
}) {
  const { restoreCustomer, deleteCustomer } = useCustomers();

  const handleRestore = (e: React.MouseEvent) => {
    e.stopPropagation();
    restoreCustomer(customerId);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Kontakt "${customerName}" wirklich löschen?`)) {
      deleteCustomer(customerId);
    }
  };

  return (
    <div className="flex items-center gap-1 shrink-0">
      <button
        onClick={handleRestore}
        title="Wiederherstellen"
        className="text-xs text-gray-500 hover:text-gray-700 px-1.5 py-0.5 rounded hover:bg-gray-100"
      >
        ↩
      </button>
      <button
        onClick={handleDelete}
        title="Löschen"
        className="text-xs text-red-400 hover:text-red-600 px-1.5 py-0.5 rounded hover:bg-red-50"
      >
        ✕
      </button>
    </div>
  );
}
