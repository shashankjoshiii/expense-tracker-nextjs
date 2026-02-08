import { Expense } from "./storage";

export function calculateBudget(salary: number) {
  return {
    needs: salary * 0.5,
    wants: salary * 0.3,
    savings: salary * 0.2,
  };
}

export function calculateSpent(expenses: Expense[]) {
  return expenses.reduce(
    (acc, curr) => {
      acc[curr.category] += curr.amount;
      acc.total += curr.amount;
      return acc;
    },
    { needs: 0, wants: 0, savings: 0, total: 0 }
  );
}
