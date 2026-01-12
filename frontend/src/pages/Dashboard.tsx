import { useState } from "react";
import { SummaryCards } from "../components/Dashboard/SummaryCards";
import { CashFlowChart } from "../components/Analytics/CashFlowChart";
import { RecentTransactions } from "../components/Dashboard/RecentTransactions";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { TransactionForm } from "../components/Transactions/TransactionForm";
import { Plus } from "lucide-react";

export function Dashboard() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Overview of your finances
          </p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} icon={Plus}>
          Add Transaction
        </Button>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3 col-span-1 space-y-8 h-[calc(100vh-22rem)] ">
          <CashFlowChart />
        </div>
        <div className="xl:col-span-2 col-span-1 h-[calc(100vh-22rem)]">
          <RecentTransactions />
        </div>
      </div>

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
