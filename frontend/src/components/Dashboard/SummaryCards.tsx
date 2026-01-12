import { useTransactionStore } from "../../store/useTransactionStore";
import { Card } from "../ui/Card";
import { formatCurrency } from "../../utils/formatters";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { cn } from "../../utils/cn";

export function SummaryCards() {
  const { transactions } = useTransactionStore();

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  // Mock trend data for demonstration
  const incomeTrend = 12.5;
  const expenseTrend = -2.4;
  const balanceTrend = 8.1;

  const cards = [
    {
      title: "Total Balance",
      amount: balance,
      trend: balanceTrend,
      icon: Wallet,
      gradient: "from-blue-500/10 to-cyan-500/10",
      iconColor: "text-blue-600",
      iconBg: "bg-blue-100",
    },
    {
      title: "Total Income",
      amount: totalIncome,
      trend: incomeTrend,
      icon: TrendingUp,
      gradient: "from-emerald-500/10 to-teal-500/10",
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-100",
    },
    {
      title: "Total Expenses",
      amount: totalExpenses,
      trend: expenseTrend,
      icon: TrendingDown,
      gradient: "from-rose-500/10 to-pink-500/10",
      iconColor: "text-rose-600",
      iconBg: "bg-rose-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card) => (
        <Card
          key={card.title}
          className="relative overflow-hidden border-white/40"
        >
          {/* Background Gradient Mesh */}
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-br opacity-50",
              card.gradient
            )}
          />

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>
                <h3 className="text-3xl font-bold text-gray-900 mt-2 tracking-tight">
                  {formatCurrency(card.amount)}
                </h3>
              </div>
              <div
                className={cn(
                  "p-3 rounded-2xl shadow-sm glass-panel",
                  card.iconBg,
                  "bg-opacity-50 backdrop-blur-md"
                )}
              >
                <card.icon className={cn("w-6 h-6", card.iconColor)} />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border border-white/50 shadow-sm",
                  card.trend >= 0
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-700"
                )}
              >
                {card.trend >= 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {Math.abs(card.trend)}%
              </div>
              <span className="text-xs text-gray-500 font-medium">
                vs last month
              </span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
