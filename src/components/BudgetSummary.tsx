import { Expense } from "../lib/storage";

type CategoryType =
  | "food"
  | "travel"
  | "marketing"
  | "utilities"
  | "other";

export default function BudgetSummary({
  expenses,
}: {
  expenses: Expense[];
}) {
  // Total spent
  const totalSpent = expenses.reduce(
    (sum, exp) => sum + exp.amount,
    0
  );

  // Category totals
  const categoryTotals: Record<CategoryType, number> = {
    food: 0,
    travel: 0,
    marketing: 0,
    utilities: 0,
    other: 0,
  };

  expenses.forEach((exp) => {
    categoryTotals[exp.category as CategoryType] += exp.amount;
  });

  // Highest spending category
  const highestCategory = Object.entries(
    categoryTotals
  ).sort((a, b) => b[1] - a[1])[0];

  const categoryColors = {
    food: "bg-green-500",
    travel: "bg-blue-500",
    marketing: "bg-purple-500",
    utilities: "bg-yellow-500",
    other: "bg-slate-500",
  };

  return (
    <div className="space-y-5">
      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Total Expenses */}
        <div className="bg-white border rounded-2xl p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Expenses
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            ₹{totalSpent.toLocaleString()}
          </h2>
        </div>

        {/* Transactions */}
        <div className="bg-white border rounded-2xl p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Transactions
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            {expenses.length}
          </h2>
        </div>

        {/* Highest Category */}
        <div className="bg-white border rounded-2xl p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Highest Spending
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-1 capitalize">
            {highestCategory?.[0] || "N/A"}
          </h2>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white border rounded-2xl p-5 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4">
          Spending By Category
        </h3>

        <div className="space-y-4">
          {Object.entries(categoryTotals).map(
            ([category, amount]) => {
              const percent =
                totalSpent > 0
                  ? Math.round(
                      (amount / totalSpent) * 100
                    )
                  : 0;

              return (
                <div key={category}>
                  
                  {/* Label */}
                  <div className="flex justify-between mb-1 text-sm">
                    <span className="capitalize font-medium">
                      {category}
                    </span>

                    <span className="text-slate-600">
                      ₹{amount.toLocaleString()} ({percent}%)
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-3 bg-slate-100 rounded-full">
                    <div
                      className={`h-3 rounded-full ${
                        categoryColors[
                          category as CategoryType
                        ]
                      }`}
                      style={{
                        width: `${percent}%`,
                      }}
                    />
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}