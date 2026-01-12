import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTransactionStore } from "../../store/useTransactionStore";
import { Card } from "../ui/Card";
import { formatCurrency } from "../../utils/formatters";
import {
  startOfMonth,
  subMonths,
  format,
  endOfMonth,
  isWithinInterval,
} from "date-fns";

export function CashFlowChart() {
  const { transactions } = useTransactionStore();

  const data = useMemo(() => {
    const today = new Date();
    const last6Months = Array.from({ length: 6 }).map((_, i) => {
      const date = subMonths(today, 5 - i);
      return {
        date,
        name: format(date, "MMM"),
        fullName: format(date, "MMMM yyyy"),
        Income: 0,
        Expense: 0,
      };
    });

    transactions.forEach((t) => {
      const tDate = new Date(t.date);
      const monthData = last6Months.find((m) =>
        isWithinInterval(tDate, {
          start: startOfMonth(m.date),
          end: endOfMonth(m.date),
        })
      );

      if (monthData) {
        if (t.type === "income") {
          monthData.Income += t.amount;
        } else {
          monthData.Expense += t.amount;
        }
      }
    });

    return last6Months;
  }, [transactions]);

  // Custom Toolkit Component
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-xl border border-white/50 p-4 rounded-2xl shadow-xl">
          <p className="text-sm font-bold text-gray-900 mb-2">
            {payload[0].payload.fullName}
          </p>
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs text-gray-600">Income</span>
              </div>
              <span className="text-sm font-bold text-emerald-600">
                {formatCurrency(payload[0].value)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="text-xs text-gray-600">Expenses</span>
              </div>
              <span className="text-sm font-bold text-rose-600">
                {formatCurrency(payload[1].value)}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="flex flex-col bg-white/60 h-full">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900">Cash Flow</h3>
        <p className="text-sm text-gray-500">Income vs Expenses over time</p>
      </div>

      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            barSize={12}
            barGap={4}
          >
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              tickFormatter={(value) => `₹${value / 1000}k`}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "transparent" }}
            />
            <Bar dataKey="Income" fill="#10b981" radius={[4, 4, 4, 4]} />
            <Bar dataKey="Expense" fill="#f43f5e" radius={[4, 4, 4, 4]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
