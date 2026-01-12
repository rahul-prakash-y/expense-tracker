import { useTransactionStore } from "../../store/useTransactionStore";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { cn } from "../../utils/cn";
import {
  ArrowRight,
  ShoppingBag,
  Coffee,
  Home,
  Car,
  HeartPulse,
  Trash2,
} from "lucide-react";
import { EmptyState } from "../ui/EmptyState";
import { useNavigate } from "react-router-dom";

const categoryIcons: Record<string, React.ElementType> = {
  Food: Coffee,
  Rent: Home,
  Transportation: Car,
  Healthcare: HeartPulse,
  Shopping: ShoppingBag,
};

export function RecentTransactions() {
  const { transactions, deleteTransaction } = useTransactionStore();
  const recentTransactions = transactions.slice(0, 5);
  const navigate = useNavigate();

  if (recentTransactions.length === 0) {
    return (
      <Card className="h-full min-h-[400px] flex items-center justify-center">
        <EmptyState
          icon={ShoppingBag}
          title="No transactions yet"
          description="Start tracking your expenses by adding your first transaction."
        />
      </Card>
    );
  }

  return (
    <Card className="flex flex-col h-full bg-white/60 overflow-y-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Recent Activity</h3>
          <p className="text-sm text-gray-500">Your latest financial moves</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-primary-600 hover:text-primary-700 hover:bg-primary-50"
          onClick={() => navigate("/transactions")}
        >
          View All <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      <div className="space-y-3 flex-1">
        {recentTransactions.map((transaction, index) => {
          const Icon = categoryIcons[transaction.category] || ShoppingBag;
          const isExpense = transaction.type === "expense";

          return (
            <div
              key={transaction.id}
              className="group flex items-center justify-between p-4 rounded-2xl hover:bg-white border border-transparent hover:border-white/60 hover:shadow-lg hover:shadow-gray-200/40 transition-all duration-300"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-5">
                <div
                  className={cn(
                    "p-3 rounded-2xl transition-colors duration-300",
                    isExpense
                      ? "bg-rose-50 text-rose-600 group-hover:bg-rose-100"
                      : "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100"
                  )}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 mb-0.5">
                    {transaction.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                    <span className="bg-gray-100 px-2 py-0.5 rounded-full">
                      {transaction.category}
                    </span>
                    <span>{formatDate(transaction.date)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={cn(
                    "font-bold text-sm",
                    isExpense ? "text-rose-600" : "text-emerald-600"
                  )}
                >
                  {isExpense ? "-" : "+"}
                  {formatCurrency(transaction.amount)}
                </span>
                <button
                  onClick={() => deleteTransaction(transaction.id)}
                  className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
