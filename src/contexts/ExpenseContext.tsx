import { createContext, useContext, useState, type ReactNode } from "react";
import type { Expense } from "../types/Expense";

type ExpenseContextValue = {
  expenses: Expense[];
  totalAmount: number;
  addExpense: (expense: Expense) => void;
  removeExpenseById: (id: string) => void;
};

const ExpenseContext = createContext<ExpenseContextValue | undefined>(
  undefined,
);

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addExpense = (expense: Expense) => {
    setExpenses(prev => [...prev, expense]);
  };
  const removeExpenseById = (id: string) => {
    setExpenses(prev => prev.filter(f => f.id !== id));
  };

  // settlements only move money between friends, so they are not spending
  const totalAmount = expenses
    .filter(e => !e.isSettlement)
    .reduce((total, e) => total + e.amount, 0);

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        totalAmount,
        addExpense,
        removeExpenseById,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export function useExpenses() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) {
    throw new Error("useExpenses must be used inside FriendProvider!");
  }
  return ctx;
}
