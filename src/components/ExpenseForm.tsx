"use client";

import { useState } from "react";
import { saveExpense } from "../lib/storage";

export default function ExpenseForm({
  onAdd,
  remainingBalance,
}: {
  onAdd: () => void;
  remainingBalance: number;
}) {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [category, setCategory] =
    useState<"needs" | "wants" | "savings" | "">("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const value = Number(amount);

    if (!value || value <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (!category) {
      setError("Please select a category");
      return;
    }

    if (value > remainingBalance) {
      setError("Expense exceeds remaining balance");
      return;
    }

    saveExpense({
      amount: value,
      category,
      note: note || "Expense",
      date: new Date().toISOString(),
    });

    setAmount("");
    setNote("");
    setCategory("");
    onAdd();
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow-lg border">
      <h3 className="text-lg font-bold mb-4">
        Add Transaction
      </h3>

      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as any)
            }
            className="border rounded-lg px-3 py-2"
          >
            <option value="">Select category</option>
            <option value="needs">Needs</option>
            <option value="wants">Wants</option>
            <option value="savings">Savings</option>
          </select>
        </div>

        <input
          type="text"
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full"
        />

        {error && (
          <p className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800"
        >
          Add Expense
        </button>
      </form>
    </div>
  );
}
