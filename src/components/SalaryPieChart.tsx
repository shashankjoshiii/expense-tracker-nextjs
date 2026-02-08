"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const DATA = [
  { name: "Needs", percent: 50, color: "#3b82f6" },
  { name: "Wants", percent: 30, color: "#8b5cf6" },
  { name: "Savings", percent: 20, color: "#10b981" },
];

export default function SalaryPieChart({
  salary,
}: {
  salary: number;
}) {
  const chartData = DATA.map((d) => ({
    ...d,
    value: Math.round(
      salary * (d.percent / 100)
    ),
  }));

  return (
    <div className="bg-white p-6 rounded-2xl border shadow-sm">
      <h2 className="text-lg font-bold mb-4">
        Budget Breakdown
      </h2>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
            >
              {chartData.map((item, i) => (
                <Cell
                  key={i}
                  fill={item.color}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Values BELOW chart – stable */}
      <div className="grid grid-cols-3 gap-4 mt-4 text-center text-sm">
        {chartData.map((item) => (
          <div key={item.name}>
            <p
              className="font-semibold"
              style={{ color: item.color }}
            >
              {item.name}
            </p>
            <p>
              ₹{item.value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
