export interface Expense {
  id: string;
  amount: number;
  category: "needs" | "wants" | "savings";
  date: string;
  note: string;
}

const SALARY_KEY = "salary";
const EXPENSE_KEY = "expenses";

function generateId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString();
}

export function getSalary() {
  if (typeof window === "undefined") return 0;
  return Number(localStorage.getItem(SALARY_KEY)) || 0;
}

export function saveSalary(value: number) {
  localStorage.setItem(SALARY_KEY, String(value));
}

export function getExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(EXPENSE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveExpense(expense: Omit<Expense, "id">) {
  const expenses = getExpenses();
  expenses.unshift({ ...expense, id: generateId() });
  localStorage.setItem(EXPENSE_KEY, JSON.stringify(expenses));
}

export function clearData() {
  localStorage.removeItem(SALARY_KEY);
  localStorage.removeItem(EXPENSE_KEY);
}
