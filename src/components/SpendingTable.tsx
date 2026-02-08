"use client";

import { useState } from "react";
import { Expense } from "../lib/storage";

type FilterType = "most" | "least";

export default function SpendingTable({
  expenses,
}: {
  expenses: Expense[];
}) {
  const [filter, setFilter] = useState<FilterType>("most");

  if (expenses.length === 0) {
    return (
      <div className="bg-white p-5 rounded-2xl border shadow-sm">
        <h3 className="font-bold text-slate-700 mb-3">
          Spending Insights (This Month)
        </h3>
        <p className="text-sm text-slate-400 text-center py-4">
          No expenses recorded yet
        </p>
      </div>
    );
  }

  // Sort individual expenses directly (not aggregated)
  const rows = [...expenses].sort((a, b) =>
    filter === "most"
      ? b.amount - a.amount
      : a.amount - b.amount
  );

  return (
    <div className="bg-white p-5 rounded-2xl border shadow-sm">
      {/* Header + Filter */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-slate-700">
          Spending Insights (This Month)
        </h3>

        <div className="flex gap-2 text-sm">
          <button
            onClick={() => setFilter("most")}
            className={`px-3 py-1 rounded-lg border ${
              filter === "most"
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-700"
            }`}
          >
            Most Spent
          </button>

          <button
            onClick={() => setFilter("least")}
            className={`px-3 py-1 rounded-lg border ${
              filter === "least"
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-700"
            }`}
          >
            Least Spent
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <div className="grid grid-cols-3 bg-slate-100 px-4 py-2 text-sm font-semibold">
          <span>Note</span>
          <span className="text-center">Category</span>
          <span className="text-right">Amount</span>
        </div>

        {rows.map((exp) => (
          <div
            key={exp.id}
            className="grid grid-cols-3 px-4 py-3 text-sm border-t"
          >
            <span className="truncate">
              {exp.note}
            </span>

            <span className="text-center capitalize">
              {exp.category}
            </span>

            <span className="text-right font-semibold">
              ₹{exp.amount.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
