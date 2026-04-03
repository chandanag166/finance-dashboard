import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import TransactionTable from "../components/transactions/TransactionTable";

const TransactionsPage = () => {
  const [role, setRole] = useState("admin");
  const navigate = useNavigate();

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full min-h-screen bg-gray-100">
        <Navbar role={role} setRole={setRole} />

        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4">Transactions</h2>

          {role === "admin" && (
            <button
              onClick={() => navigate("/add")}
              className="mb-4 px-4 py-2 bg-blue-500 text-white rounded"
            >
              + Add Transaction
            </button>
          )}

          <TransactionTable role={role} />
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;