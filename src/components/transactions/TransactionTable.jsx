import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TransactionContext } from "../../context/TransactionContext";

const TransactionTable = ({ role }) => {
  const { transactions, deleteTransaction } = useContext(TransactionContext);
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch = item.category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || item.type === filter;

    return matchesSearch && matchesFilter;
  });

  // ✅ HANDLE DELETE
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete?")) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow mt-4">
      <h2 className="text-lg font-bold mb-3">Transactions</h2>

      {/* SEARCH + FILTER */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* TABLE */}
      <table className="w-full">
        <thead>
          <tr className="text-left border-b">
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
            {role === "admin" && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {filteredTransactions.length === 0 ? (
            <tr>
              <td
                colSpan={role === "admin" ? 5 : 4}
                className="text-center py-4 text-gray-500"
              >
                No transactions found
              </td>
            </tr>
          ) : (
            filteredTransactions.map((item) => (
              <tr key={item.id} className="border-b">
                <td>{item.date}</td>
                <td>{item.category}</td>
                <td>${item.amount}</td>

                <td>
                  <span
                    className={`px-2 py-1 text-white rounded ${
                      item.type === "income"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  >
                    {item.type}
                  </span>
                </td>

                {role === "admin" && (
                  <td className="flex gap-3">
                    {/* EDIT */}
                    <button
                      className="text-blue-500 hover:underline"
                      onClick={() => navigate(`/edit/${item.id}`)}
                    >
                      Edit
                    </button>

                    {/* DELETE */}
                    <button
                      className="text-red-500 hover:underline"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;