export interface Expense {
  id: string;
  amount: number;

  category:
    | "food"
    | "travel"
    | "marketing"
    | "utilities"
    | "other";

  date: string;
  note: string;
}

const EXPENSE_KEY = "expenses";

// Generate ID
function generateId() {
  return typeof crypto !== "undefined" &&
    crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString();
}

// Get expenses
export function getExpenses(): Expense[] {
  if (typeof window === "undefined") {
    return [];
  }

  const data =
    localStorage.getItem(EXPENSE_KEY);

  return data
    ? JSON.parse(data)
    : [];
}

// Save expense
export function saveExpense(
  expense: Omit<Expense, "id">
) {
  const expenses = getExpenses();

  expenses.unshift({
    ...expense,
    id: generateId(),
  });

  localStorage.setItem(
    EXPENSE_KEY,
    JSON.stringify(expenses)
  );
}

// DELETE expense
export function deleteExpense(
  id: string
) {
  const expenses = getExpenses();

  const updatedExpenses =
    expenses.filter(
      (expense) =>
        expense.id !== id
    );

  localStorage.setItem(
    EXPENSE_KEY,
    JSON.stringify(updatedExpenses)
  );
}

// Clear all
export function clearExpenses() {
  localStorage.removeItem(
    EXPENSE_KEY
  );
}