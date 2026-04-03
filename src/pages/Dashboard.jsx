import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import SummaryCards from "../components/dashboard/SummaryCards";
import Charts from "../components/dashboard/Charts";
import Insights from "../components/Insights/Insights";
import TransactionTable from "../components/transactions/TransactionTable";

const Dashboard = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("admin");

  // ✅ LOAD FROM LOCAL STORAGE
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, date: "2026-04-01", category: "Food", amount: 50, type: "expense" },
          { id: 2, date: "2026-04-02", category: "Salary", amount: 2000, type: "income" },
          { id: 3, date: "2026-04-03", category: "Shopping", amount: 150, type: "expense" },
          { id: 4, date: "2026-04-04", category: "Freelance", amount: 500, type: "income" },
        ];
  });

  // ✅ SAVE TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // 🔍 Search + Filter
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredData = transactions.filter((tx) => {
    return (
      tx.category.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "all" || tx.type === filter)
    );
  });

  return (
    <div>
      <Sidebar />

      <div className="ml-0 md:ml-64 min-h-screen bg-gray-100">
        <Navbar role={role} setRole={setRole} />

        <div className="p-6 max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Welcome back 👋</h2>

          <SummaryCards />
          <Charts />
          <Insights />

          {/* ADD BUTTON */}
          {role === "admin" && (
            <button
              onClick={() => navigate("/add")}
              className="mt-6 px-4 py-2 bg-blue-500 text-white rounded"
            >
              + Add Transaction
            </button>
          )}

         

          <TransactionTable role={role} data={filteredData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;