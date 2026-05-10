"use client";

import {
  useEffect,
  useState,
} from "react";

export default function SalaryPieChart({
  totalAmount,
}: {
  totalAmount: number;
}) {
  const API_KEY =
    "e1d882781139d351fcef3682";

  const [currency, setCurrency] =
    useState("USD");

  const [rate, setRate] =
    useState<number | null>(
      null
    );

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const fetchRates =
      async () => {
        try {
          setLoading(
            true
          );

          setError(
            ""
          );

          const response =
            await fetch(
              `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/INR`
            );

          if (
            !response.ok
          ) {
            throw new Error(
              "API error"
            );
          }

          const data =
            await response.json();

          if (
            !data
              ?.conversion_rates
          ) {
            throw new Error(
              "Invalid API response"
            );
          }

          setRate(
            data
              .conversion_rates[
              currency
            ]
          );
        } catch {
          setError(
            "Failed to fetch live exchange rates"
          );

          setRate(
            null
          );
        } finally {
          setLoading(
            false
          );
        }
      };

    fetchRates();
  }, [currency]);

  const convertedAmount =
    rate
      ? (
          totalAmount *
          rate
        ).toFixed(
          2
        )
      : "0.00";

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border shadow-sm">

      {/* Heading */}
      <h2 className="text-lg font-bold mb-4">
        Live Currency Converter
      </h2>

      {/* Currency Dropdown */}
      <select
        value={
          currency
        }
        onChange={(
          e
        ) =>
          setCurrency(
            e.target
              .value
          )
        }
        className="w-full border rounded-xl px-3 py-3 text-sm sm:text-base mb-4"
      >
        <option value="USD">
          USD ($)
        </option>

        <option value="EUR">
          EUR (€)
        </option>

        <option value="GBP">
          GBP (£)
        </option>

        <option value="AED">
          AED
        </option>

        <option value="JPY">
          JPY (¥)
        </option>
      </select>

      {/* Loading State */}
      {loading && (
        <p className="text-sm text-slate-500">
          Fetching live rates...
        </p>
      )}

      {/* Error State */}
      {error && (
        <div className="space-y-2">
          
          <p className="text-sm text-red-600">
            {error}
          </p>

          <p className="text-sm text-slate-600">
            Showing INR only
          </p>

          <p className="text-xl font-bold">
            ₹
            {totalAmount.toLocaleString()}
          </p>
        </div>
      )}

      {/* Success State */}
      {!loading &&
        !error &&
        rate && (
          <div className="space-y-2">

            <p className="text-slate-600 text-sm sm:text-base">
              Total Expenses (INR)
            </p>

            <p className="text-xl sm:text-2xl font-bold">
              ₹
              {totalAmount.toLocaleString()}
            </p>

            <hr className="my-2" />

            <p className="text-slate-600 text-sm sm:text-base">
              Converted Amount
            </p>

            <p className="text-2xl sm:text-3xl font-bold text-lime-600 break-words">
              {
                currency
              }{" "}
              {
                convertedAmount
              }
            </p>
          </div>
        )}
    </div>
  );
}