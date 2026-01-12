import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useTransactionStore } from "../../store/useTransactionStore";
import { Card } from "../ui/Card";
import { formatCurrency } from "../../utils/formatters";
import { ShoppingBag } from "lucide-react";
import { EmptyState } from "../ui/EmptyState";

// Modern vibrant colors
const COLORS = [
  "#3b82f6", // Blue
  "#8b5cf6", // Violet
  "#ec4899", // Pink
  "#f43f5e", // Rose
  "#f97316", // Orange
  "#eab308", // Yellow
  "#10b981", // Emerald
  "#06b6d4", // Cyan
];

export function ExpenseChart() {
  const { transactions } = useTransactionStore();

  const data = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => {
      const existing = acc.find((item) => item.name === curr.category);
      if (existing) {
        existing.value += curr.amount;
      } else {
        acc.push({ name: curr.category, value: curr.amount });
      }
      return acc;
    }, [] as { name: string; value: number }[])
    .sort((a, b) => b.value - a.value);

  const totalExpense = data.reduce((sum, item) => sum + item.value, 0);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const percent = ((data.value / totalExpense) * 100).toFixed(1);

      return (
        <div className="bg-white/90 backdrop-blur-xl border border-white/50 p-3 rounded-2xl shadow-xl">
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: data.payload.fill }}
            />
            <span className="font-bold text-gray-900">{data.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-gray-500 text-sm font-medium">
              {formatCurrency(data.value)}
            </span>
            <span className="text-xs font-bold bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">
              {percent}%
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  if (data.length === 0) {
    return (
      <Card className="h-[400px] flex items-center justify-center">
        <EmptyState
          icon={ShoppingBag}
          title="No expenses to analyze"
          description="Add some expense transactions to see your spending breakdown."
        />
      </Card>
    );
  }

  return (
    <Card className="flex flex-col bg-white/60 ">
      <div className="mb-2">
        <h3 className="text-xl font-bold text-gray-900">Expenses Breakdown</h3>
        <p className="text-sm text-gray-500">Where your money goes</p>
      </div>

      <div className="flex-1 flex max-md:flex-col items-center">
        <div className="w-full md:w-1/2 h-[250px] md:h-full relative">
          {/* Center Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                Total
              </p>
              <p className="text-xl font-bold text-gray-900">
                {formatCurrency(totalExpense)}
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                    className="stroke-transparent outline-none transition-all duration-300 hover:opacity-80"
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="w-full md:w-1/2 md:pl-8 overflow-y-auto max-h-[160px] md:max-h-full pr-2">
          <div className="space-y-3">
            {data.map((entry, index) => (
              <div
                key={entry.name}
                className="flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full shadow-sm"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {entry.name}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">
                    {formatCurrency(entry.value)}
                  </p>
                  <p className="text-xs text-gray-400 font-medium">
                    {((entry.value / totalExpense) * 100).toFixed(0)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
