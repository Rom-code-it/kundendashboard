import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { COLUMNS } from '@/constants/columns';
import { isValidColumnId } from '@/utils/helpers';
import type { Customer, ColumnId } from '@/types/customer';
import { useCustomers } from '@/hooks/useCustomers';
import { Column } from '@/components/Board/Column';
import { CustomerCard } from '@/components/Card/CustomerCard';
import { Button } from '@/components/UI/Button';

export function Board() {
  const {
    customers,
    showArchived,
    openCreateModal,
    toggleShowArchived,
    moveCustomer,
    reorderCustomerInColumn,
  } = useCustomers();

  const [activeCustomer, setActiveCustomer] = useState<Customer | null>(null);

  // activationConstraint prevents click from triggering drag
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const id = String(event.active.id);
    const customer = customers.find((c) => c.id === id) ?? null;
    setActiveCustomer(customer);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const overId = event.over ? String(event.over.id) : null;
    if (!overId || !activeCustomer) return;

    // Check if dragged over a different column (not a card within same column)
    if (isValidColumnId(overId) && overId !== activeCustomer.columnId) {
      moveCustomer(activeCustomer.id, overId as ColumnId);
      setActiveCustomer((prev) => (prev ? { ...prev, columnId: overId as ColumnId } : null));
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCustomer(null);
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    if (activeId === overId) return;

    const draggedCustomer = customers.find((c) => c.id === activeId);
    if (!draggedCustomer) return;

    // Dropped on another card in the same column → reorder
    const overCustomer = customers.find((c) => c.id === overId);
    if (overCustomer && overCustomer.columnId === draggedCustomer.columnId) {
      const columnCards = customers.filter(
        (c) => c.columnId === draggedCustomer.columnId && !c.archived
      );
      const fromIndex = columnCards.findIndex((c) => c.id === activeId);
      const toIndex = columnCards.findIndex((c) => c.id === overId);
      if (fromIndex !== -1 && toIndex !== -1) {
        reorderCustomerInColumn(draggedCustomer.columnId, fromIndex, toIndex);
      }
    }
    // Dropped on a column → already handled in onDragOver (live switching)
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 shrink-0">
        <h1 className="text-lg font-semibold text-gray-900">Sales Pipeline</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleShowArchived}
            className={[
              'text-sm px-3 py-1.5 rounded-lg border transition-colors duration-fast',
              showArchived
                ? 'bg-gray-800 text-white border-gray-800'
                : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50',
            ].join(' ')}
          >
            {showArchived ? 'Archiv ausblenden' : 'Archiv anzeigen'}
          </button>
          <Button onClick={openCreateModal}>+ Neuer Kontakt</Button>
        </div>
      </header>

      {/* Kanban board */}
      <main className="flex-1 overflow-x-auto overflow-y-auto px-6 py-5">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 h-full min-w-max">
            {COLUMNS.map((column) => (
              <Column key={column.id} column={column} />
            ))}
          </div>

          {/* Ghost card shown while dragging */}
          <DragOverlay>
            {activeCustomer ? (
              <CustomerCard customer={activeCustomer} isDragOverlay />
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>
    </div>
  );
}
