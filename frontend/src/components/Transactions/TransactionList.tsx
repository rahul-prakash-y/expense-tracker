import { useState, useEffect } from "react";
import { useTransactionStore } from "../../store/useTransactionStore";
import { Card } from "../ui/Card";
import { Select } from "../ui/Select";
import { formatCurrency, formatDate } from "../../utils/formatters";

import {
  Trash2,
  Search,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { cn } from "../../utils/cn";
import { EmptyState } from "../ui/EmptyState";
import { ShoppingBag } from "lucide-react";

export function TransactionList() {
  const {
    getFilteredTransactions,
    deleteTransaction,
    fetchTransactions,
    isLoading,
  } = useTransactionStore();
  const [dateRange, setDateRange] = useState<"week" | "month" | "all">("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "income" | "expense">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  useEffect(() => {
    setCurrentPage(1);
  }, [dateRange, typeFilter, searchQuery]);

  const filteredTransactions = getFilteredTransactions(
    dateRange,
    typeFilter
  ).filter(
    (t) =>
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <Card className="flex flex-col gap-6 h-[calc(100vh-9rem)]">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <h2 className="text-lg font-semibold text-gray-900">Transactions</h2>

        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-auto md:flex-none">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 w-full md:w-48 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>

          <Select
            options={[
              { label: "This Month", value: "month" },
              { label: "This Week", value: "week" },
              { label: "All Time", value: "all" },
            ]}
            value={dateRange}
            onChange={(value) => setDateRange(value as any)}
            className="w-full md:w-32"
          />

          <Select
            options={[
              { label: "All Types", value: "all" },
              { label: "Income", value: "income" },
              { label: "Expenses", value: "expense" },
            ]}
            value={typeFilter}
            onChange={(value) => setTypeFilter(value as any)}
            className="w-full md:w-32"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto min-h-0">
        <table className="w-full text-left text-sm relative">
          <thead className="bg-gray-50 text-gray-600 border-b border-gray-200 uppercase text-xs sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Description</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              <th className="px-4 py-3 font-semibold text-right">Amount</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="h-64">
                  <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-3">
                    <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
                    <p className="text-sm font-medium">
                      Loading transactions...
                    </p>
                  </div>
                </td>
              </tr>
            ) : filteredTransactions.length == 0 ? (
              <tr>
                <td colSpan={6} className="py-8">
                  <EmptyState
                    icon={ShoppingBag}
                    title="No transactions found"
                    description="Try adjusting your filters or search query."
                  />
                </td>
              </tr>
            ) : (
              paginatedTransactions.map((t) => (
                <tr
                  key={t.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                    {formatDate(t.date)}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {t.description}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-md bg-gray-100 text-gray-700 text-xs font-medium">
                      {t.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center px-2 py-1 rounded-md text-xs font-medium",
                        t.type === "income"
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-700"
                      )}
                    >
                      {t.type === "income" ? "Income" : "Expense"}
                    </span>
                  </td>
                  <td
                    className={cn(
                      "px-4 py-3 text-right font-semibold whitespace-nowrap",
                      t.type === "income" ? "text-green-600" : "text-red-600"
                    )}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {formatCurrency(t.amount)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => deleteTransaction(t.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1"
                      title="Delete transaction"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <div className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-medium">
              {(currentPage - 1) * itemsPerPage + 1}
            </span>{" "}
            to{" "}
            <span className="font-medium">
              {Math.min(
                currentPage * itemsPerPage,
                filteredTransactions.length
              )}
            </span>{" "}
            of{" "}
            <span className="font-medium">{filteredTransactions.length}</span>{" "}
            results
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-medium text-gray-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}
