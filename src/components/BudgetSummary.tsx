import { Expense } from "../lib/storage";
import { calculateBudget } from "../lib/budget";

export default function BudgetSummary({
  salary,
  expenses,
}: {
  salary: number;
  expenses: Expense[];
}) {
  const budget = calculateBudget(salary);

  const spent = expenses.reduce(
    (acc, e) => {
      acc[e.category] += e.amount;
      acc.total += e.amount;
      return acc;
    },
    { needs: 0, wants: 0, savings: 0, total: 0 }
  );

  const categories = [
    {
      key: "needs",
      label: "Needs",
      limit: budget.needs,
      used: spent.needs,
      color: "bg-blue-500",
      bg: "bg-blue-100",
    },
    {
      key: "wants",
      label: "Wants",
      limit: budget.wants,
      used: spent.wants,
      color: "bg-purple-500",
      bg: "bg-purple-100",
    },
    {
      key: "savings",
      label: "Savings",
      limit: budget.savings,
      used: spent.savings,
      color: "bg-emerald-500",
      bg: "bg-emerald-100",
    },
  ];

  return (
    <div className="space-y-6">
      {categories.map((cat) => {
        const limitPercent =
          cat.limit > 0
            ? Math.min((cat.used / cat.limit) * 100, 100)
            : 0;

        const totalPercent =
          spent.total > 0
            ? Math.round((cat.used / spent.total) * 100)
            : 0;

        return (
          <div
            key={cat.key}
            className="bg-white rounded-xl p-4 shadow-sm border"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold">
                {cat.label}
              </span>

              <span className="text-sm text-slate-600">
                {totalPercent}% of spending
              </span>
            </div>

            {/* Progress bar = limit usage */}
            <div className={`w-full h-3 rounded-full ${cat.bg}`}>
              <div
                className={`h-3 rounded-full ${cat.color}`}
                style={{ width: `${limitPercent}%` }}
              />
            </div>

            <p className="text-xs text-slate-500 mt-2">
              ₹{cat.used.toLocaleString()} of ₹
              {cat.limit.toLocaleString()} budget
            </p>
          </div>
        );
      })}
    </div>
  );
}
