import { useEffect } from 'react';
import { useCustomers } from '@/hooks/useCustomers';
import { Board } from '@/components/Board/Board';
import { CreateCustomerModal } from '@/components/Modal/CreateCustomerModal';

export default function App() {
  const { loadCustomers } = useCustomers();

  // Load persisted data on mount
  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  return (
    <div className="h-screen flex flex-col bg-board-bg overflow-hidden">
      <Board />
      <CreateCustomerModal />
    </div>
  );
}
