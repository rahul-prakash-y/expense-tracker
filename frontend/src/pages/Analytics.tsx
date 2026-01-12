import { ExpenseChart } from "../components/Analytics/ExpenseChart";
import { CashFlowChart } from "../components/Analytics/CashFlowChart";

export function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">
          Detailed breakdown of your financial activity
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="xl:col-span-1 col-span-1 h-[calc(100dvh-17rem)] xl:h-full">
          <CashFlowChart />
        </div>
        <div className="xl:col-span-1 col-span-1 h-[calc(100dvh-17rem)] xl:h-full">
          <ExpenseChart />
        </div>
      </div>
    </div>
  );
}
