"use client";

import { useState } from "react";
import {
  Expense,
  deleteExpense,
} from "../lib/storage";

type FilterType =
  | "most"
  | "least";

export default function SpendingTable({
  expenses,
  onDelete,
}: {
  expenses: Expense[];
  onDelete: () => void;
}) {
  const [filter, setFilter] =
    useState<FilterType>(
      "most"
    );

  // Empty state
  if (expenses.length === 0) {
    return (
      <div className="bg-white p-5 rounded-2xl border shadow-sm">
        <h3 className="font-bold text-slate-700 mb-3">
          Expense History
        </h3>

        <p className="text-sm text-slate-400 text-center py-4">
          No expenses added yet
        </p>
      </div>
    );
  }

  // Sorting
  const rows = [
    ...expenses,
  ].sort((a, b) =>
    filter === "most"
      ? b.amount - a.amount
      : a.amount - b.amount
  );

  const handleDelete = (
    id: string
  ) => {
    deleteExpense(id);
    onDelete();
  };

  const badgeColors = {
    food: "bg-green-100 text-green-700",
    travel:
      "bg-blue-100 text-blue-700",
    marketing:
      "bg-purple-100 text-purple-700",
    utilities:
      "bg-yellow-100 text-yellow-700",
    other:
      "bg-slate-100 text-slate-700",
  };

  return (
    <div className="bg-white p-5 rounded-2xl border shadow-sm">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-4">
        
        <h3 className="font-bold text-slate-800">
          Expense History
        </h3>

        {/* Filters */}
        <div className="flex gap-2 text-sm">
          
          <button
            onClick={() =>
              setFilter(
                "most"
              )
            }
            className={`px-3 py-1 rounded-lg border ${
              filter ===
              "most"
                ? "bg-lime-500 text-black"
                : "bg-white text-slate-700"
            }`}
          >
            Highest
          </button>

          <button
            onClick={() =>
              setFilter(
                "least"
              )
            }
            className={`px-3 py-1 rounded-lg border ${
              filter ===
              "least"
                ? "bg-lime-500 text-black"
                : "bg-white text-slate-700"
            }`}
          >
            Lowest
          </button>
        </div>
      </div>

      {/* Expense List */}
      <div className="space-y-3">
        {rows.map(
          (exp) => (
            <div
              key={exp.id}
              className="border rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
            >
              
              {/* Left */}
              <div>
                <p className="font-semibold text-slate-800">
                  {
                    exp.note
                  }
                </p>

                <span
                  className={`inline-block mt-1 text-xs px-2 py-1 rounded-full capitalize ${
                    badgeColors[
                      exp.category as keyof typeof badgeColors
                    ]
                  }`}
                >
                  {
                    exp.category
                  }
                </span>
              </div>

              {/* Right */}
              <div className="flex items-center gap-4">
                
                <p className="font-bold text-slate-900">
                  ₹
                  {exp.amount.toLocaleString()}
                </p>

                <button
                  onClick={() =>
                    handleDelete(
                      exp.id
                    )
                  }
                  className="text-red-500 text-sm font-medium hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}