"use client";

import { useState } from "react";
import { saveExpense } from "../lib/storage";

type CategoryType =
  | "food"
  | "travel"
  | "marketing"
  | "utilities"
  | "other";

export default function ExpenseForm({
  onAdd,
  remainingBalance,
}: {
  onAdd: () => void;
  remainingBalance: number;
}) {
  const [name, setName] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const [category, setCategory] =
    useState<
      CategoryType | ""
    >("");

  const [error, setError] =
    useState("");

  const submit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setError("");

    const expenseAmount =
      Number(amount);

    if (!name.trim()) {
      setError(
        "Please enter expense name"
      );
      return;
    }

    if (
      !expenseAmount ||
      expenseAmount <= 0
    ) {
      setError(
        "Please enter valid amount"
      );
      return;
    }

    if (!category) {
      setError(
        "Please select category"
      );
      return;
    }

    // Balance validation
    if (
      expenseAmount >
      remainingBalance
    ) {
      setError(
        "Expense exceeds remaining balance"
      );
      return;
    }

    saveExpense({
      note: name,
      amount:
        expenseAmount,
      category,
      date: new Date().toISOString(),
    });

    setName("");
    setAmount("");
    setCategory("");

    onAdd();
  };

  return (
    <div className="bg-white p-5 md:p-6 rounded-2xl border shadow-sm">
      
      <h2 className="text-xl font-bold text-slate-900 mb-5">
        Add New Expense
      </h2>

      <form
        onSubmit={submit}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Expense name"
          value={name}
          onChange={(
            e
          ) =>
            setName(
              e.target.value
            )
          }
          className="w-full border rounded-xl px-4 py-3"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <input
            type="number"
            placeholder="Amount (₹)"
            value={amount}
            onChange={(
              e
            ) =>
              setAmount(
                e.target.value
              )
            }
            className="border rounded-xl px-4 py-3"
          />

          <select
            value={
              category
            }
            onChange={(
              e
            ) =>
              setCategory(
                e.target
                  .value as CategoryType
              )
            }
            className="border rounded-xl px-4 py-3"
          >
            <option value="">
              Select category
            </option>

            <option value="food">
              Food
            </option>

            <option value="travel">
              Travel
            </option>

            <option value="marketing">
              Marketing
            </option>

            <option value="utilities">
              Utilities
            </option>

            <option value="other">
              Other
            </option>
          </select>
        </div>

        {error && (
          <p className="text-red-600 text-sm">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-lime-500 py-3 rounded-xl font-semibold"
        >
          Add Expense
        </button>
      </form>
    </div>
  );
}