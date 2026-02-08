"use client";

import { useEffect, useState } from "react";
import SalaryPieChart from "../components/SalaryPieChart";
import BudgetSummary from "../components/BudgetSummary";
import ExpenseForm from "../components/ExpenseForm";
import SpendingTable from "../components/SpendingTable";
import { Expense } from "../lib/storage";
import { downloadCSV } from "../lib/export";

export default function Home() {
  const [salaryInput, setSalaryInput] = useState("");
  const [salary, setSalary] = useState<number | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    localStorage.clear();
  }, []);

  const totalSpent = expenses.reduce(
    (sum, exp) => sum + exp.amount,
    0
  );

  const remainingBalance =
    salary !== null ? salary - totalSpent : 0;

  const handleCalculate = () => {
    const value = Number(salaryInput.replace(/\D/g, ""));
    if (!value) return;
    setSalary(value);
    setExpenses([]);
  };

  const refreshExpenses = () => {
    const data = localStorage.getItem("expenses");
    setExpenses(data ? JSON.parse(data) : []);
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 sm:px-8"
      style={{
        background:
          "linear-gradient(180deg, #F2E3BB 0%, #C0B87A 45%, #427A43 100%)",
      }}
    >
      <div className="w-full max-w-6xl">

        {/* HEADER */}
        <header className="text-center mb-10">
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-2"
            style={{ color: "#005F02" }}
          >
            Expense Tracker
          </h1>
          <p
            className="text-base sm:text-lg"
            style={{ color: "#427A43" }}
          >
            Smart budgeting with the 50 / 30 / 20 rule
          </p>
        </header>

        {/* SALARY SETUP */}
        {!salary && (
          <div className="flex justify-center">
            <div
              className="w-full max-w-xl p-10 sm:p-12 rounded-3xl shadow-2xl text-center"
              style={{ backgroundColor: "#F2E3BB" }}
            >
              <h2
                className="text-2xl sm:text-3xl font-bold mb-6"
                style={{ color: "#005F02" }}
              >
                Set your monthly income
              </h2>

              <input
                type="text"
                inputMode="numeric"
                placeholder="e.g. 50000"
                value={salaryInput}
                onChange={(e) =>
                  setSalaryInput(
                    e.target.value.replace(/\D/g, "")
                  )
                }
                className="w-full text-center text-xl sm:text-2xl rounded-2xl px-4 py-4 mb-6 border border-slate-400 focus:outline-none"
              />

              <button
                onClick={handleCalculate}
                className="w-full py-4 text-lg sm:text-xl rounded-2xl text-white font-bold shadow-lg"
                style={{ backgroundColor: "#005F02" }}
              >
                Start Tracking
              </button>
            </div>
          </div>
        )}

        {/* DASHBOARD */}
        {salary && (
          <div className="space-y-10">

            {/* TOP BAR */}
            <div
              className="rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row justify-between items-center gap-6"
              style={{ backgroundColor: "#C0B87A" }}
            >
              <div className="text-center sm:text-left">
                <p className="text-sm sm:text-base">
                  Remaining Balance
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold">
                  ₹{remainingBalance.toLocaleString()}
                </p>
              </div>

              <div className="text-center sm:text-right">
                <p className="text-sm">Total Spent</p>
                <p className="text-xl sm:text-2xl font-semibold">
                  ₹{totalSpent.toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => downloadCSV(expenses)}
                className="px-6 py-3 rounded-xl text-white font-semibold"
                style={{ backgroundColor: "#005F02" }}
              >
                Download Excel
              </button>
            </div>

            {/* MAIN GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

              {/* LEFT */}
              <div className="space-y-8">
                <ExpenseForm
                  onAdd={refreshExpenses}
                  remainingBalance={remainingBalance}
                />
                <SpendingTable expenses={expenses} />
              </div>

              {/* RIGHT */}
              <div className="space-y-8">
                <SalaryPieChart salary={salary} />
                <BudgetSummary salary={salary} expenses={expenses} />
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
