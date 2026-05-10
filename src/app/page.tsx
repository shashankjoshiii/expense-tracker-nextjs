"use client";

import { useEffect, useState } from "react";

import ExpenseForm from "../components/ExpenseForm";
import SpendingTable from "../components/SpendingTable";
import SalaryPieChart from "../components/SalaryPieChart";
import BudgetSummary from "../components/BudgetSummary";

import {
  Expense,
  getExpenses,
} from "../lib/storage";

import { downloadCSV } from "../lib/export";

export default function Home() {
  const [salaryInput, setSalaryInput] =
    useState("");

  const [salary, setSalary] =
    useState<number | null>(null);

  const [expenses, setExpenses] =
    useState<Expense[]>([]);

  // Load expenses
  const refreshExpenses = () => {
    const data =
      getExpenses();

    setExpenses(data);
  };

  useEffect(() => {
    refreshExpenses();
  }, []);

  // Totals
  const totalExpenses =
    expenses.reduce(
      (sum, exp) =>
        sum + exp.amount,
      0
    );

  const remainingBalance =
    salary !== null
      ? Math.max(
          salary -
            totalExpenses,
          0
        )
      : 0;

  // Start dashboard
  const handleCalculate =
    () => {
      const value =
        Number(
          salaryInput.replace(
            /\D/g,
            ""
          )
        );

      if (!value)
        return;

      // Fresh session
      localStorage.removeItem(
        "expenses"
      );

      setExpenses([]);

      setSalary(
        value
      );
    };

  // Home page
  const goHome =
    () => {
      setSalary(
        null
      );

      setSalaryInput(
        ""
      );
    };

  return (
    <main
      className="min-h-screen px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
      style={{
        background:
          "linear-gradient(180deg, #F2E3BB 0%, #C0B87A 45%, #427A43 100%)",
      }}
    >
      <div className="w-full max-w-7xl mx-auto">

        {/* Header */}
        <header className="relative text-center mb-8 sm:mb-10">

          {/* Home Button */}
          {salary && (
            <button
              onClick={
                goHome
              }
              className="absolute right-2 top-2 sm:right-0 sm:top-1/2 sm:-translate-y-1/2 px-4 py-2 rounded-xl text-white font-semibold shadow-lg text-sm sm:text-base"
              style={{
                backgroundColor:
                  "#005F02",
              }}
            >
              Home
            </button>
          )}

          <h1
            className="text-3xl sm:text-5xl font-extrabold mb-2"
            style={{
              color:
                "#005F02",
            }}
          >
            Expense Tracker
          </h1>

          <p
            className="text-sm sm:text-lg"
            style={{
              color:
                "#427A43",
            }}
          >
            Smart budgeting with expense analytics
          </p>
        </header>

        {/* Landing Page */}
        {!salary && (
          <div className="flex justify-center">

            <div
              className="w-full max-w-xl p-6 sm:p-10 rounded-3xl shadow-2xl text-center"
              style={{
                backgroundColor:
                  "#F2E3BB",
              }}
            >
              <h2
                className="text-xl sm:text-3xl font-bold mb-6"
                style={{
                  color:
                    "#005F02",
                }}
              >
                Set your monthly income
              </h2>

              <input
                type="text"
                inputMode="numeric"
                placeholder="e.g. 50000"
                value={
                  salaryInput
                }
                onChange={(
                  e
                ) =>
                  setSalaryInput(
                    e.target.value.replace(
                      /\D/g,
                      ""
                    )
                  )
                }
                className="w-full text-center text-lg sm:text-2xl rounded-2xl px-4 py-4 mb-6 border border-slate-400"
              />

              <button
                onClick={
                  handleCalculate
                }
                className="w-full py-4 text-base sm:text-xl rounded-2xl text-white font-bold"
                style={{
                  backgroundColor:
                    "#005F02",
                }}
              >
                Start Tracking
              </button>
            </div>
          </div>
        )}

        {/* Dashboard */}
        {salary && (
          <div className="space-y-8 sm:space-y-10">

            {/* Top Bar */}
            <div
              className="rounded-3xl p-5 sm:p-8 shadow-lg flex flex-col lg:flex-row justify-between items-center gap-6"
              style={{
                backgroundColor:
                  "#C0B87A",
              }}
            >
              <div className="text-center lg:text-left">

                <p className="text-sm">
                  Remaining Balance
                </p>

                <p className="text-2xl sm:text-4xl font-extrabold">
                  ₹
                  {remainingBalance.toLocaleString()}
                </p>
              </div>

              <div className="text-center">

                <p className="text-sm">
                  Total Spent
                </p>

                <p className="text-xl sm:text-2xl font-semibold">
                  ₹
                  {totalExpenses.toLocaleString()}
                </p>
              </div>

              <button
                onClick={() =>
                  downloadCSV(
                    expenses
                  )
                }
                className="px-5 py-3 rounded-xl text-white font-semibold text-sm sm:text-base"
                style={{
                  backgroundColor:
                    "#005F02",
                }}
              >
                Export CSV
              </button>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-10">

              {/* Left */}
              <div className="space-y-8">

                <ExpenseForm
                  onAdd={
                    refreshExpenses
                  }
                  remainingBalance={
                    remainingBalance
                  }
                />

                <SpendingTable
                  expenses={
                    expenses
                  }
                  onDelete={
                    refreshExpenses
                  }
                />
              </div>

              {/* Right */}
              <div className="space-y-8">

                <SalaryPieChart
                  totalAmount={
                    totalExpenses
                  }
                />

                <BudgetSummary
                  expenses={
                    expenses
                  }
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}