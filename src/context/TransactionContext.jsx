import { createContext, useState, useEffect } from "react";

export const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([
    { id: 1, date: "2026-04-01", category: "Food", amount: 50, type: "expense" },
    { id: 2, date: "2026-04-02", category: "Salary", amount: 2000, type: "income" },
    { id: 3, date: "2026-04-03", category: "Shopping", amount: 150, type: "expense" },
    { id: 4, date: "2026-04-04", category: "Freelance", amount: 500, type: "income" },
  ]);

  // ✅ ADD
  const addTransaction = (newTx) => {
    setTransactions([...transactions, { ...newTx, id: Date.now() }]);
  };

  // ✅ EDIT
  const updateTransaction = (id, updatedTx) => {
    setTransactions(
      transactions.map((tx) =>
        tx.id === id ? { ...tx, ...updatedTx } : tx
      )
    );
  };

  // ✅ DELETE (NEW)
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((tx) => tx.id !== id));
  };

  // ✅ LOCAL STORAGE (bonus)
  useEffect(() => {
    const saved = localStorage.getItem("transactions");
    if (saved) setTransactions(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction, // 👈 important
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};