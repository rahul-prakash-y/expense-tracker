import { useState } from "react";
import { TransactionList } from "../components/Transactions/TransactionList";
import { Button } from "../components/ui/Button";
import { Plus } from "lucide-react";
import { Modal } from "../components/ui/Modal";
import { TransactionForm } from "../components/Transactions/TransactionForm";

export function Transactions() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage and track your financial records
          </p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} icon={Plus}>
          Add Transaction
        </Button>
      </div>

      <TransactionList />

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Transaction"
      >
        <TransactionForm onSuccess={() => setIsAddModalOpen(false)} />
      </Modal>
    </div>
  );
}
