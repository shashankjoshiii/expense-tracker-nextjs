import { Expense } from "./storage";

/* Force Excel-safe date as TEXT */
function formatDateForExcel(dateString: string) {
  const date = new Date(dateString);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  // Leading apostrophe forces Excel to treat as text
  return `'${day}-${month}-${year}`;
}

export function downloadCSV(expenses: Expense[]) {
  if (expenses.length === 0) return;

  const headers = ["Date", "Category", "Note", "Amount"];

  const rows = expenses.map((exp) => [
    formatDateForExcel(exp.date),
    exp.category,
    exp.note,
    exp.amount,
  ]);

  const csvContent =
    [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "expenses.csv";
  link.click();

  URL.revokeObjectURL(url);
}
