import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { TransactionContext } from "../context/TransactionContext";

const EditTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { transactions, updateTransaction } = useContext(TransactionContext);

  const existing = transactions.find((t) => t.id === Number(id));

  const [form, setForm] = useState(
    existing || {
      date: "",
      category: "",
      amount: "",
      type: "expense",
    }
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateTransaction(form);
    navigate("/transactions");
  };

  if (!existing) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-red-500 text-xl">Transaction not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-lg">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          ✏️ Edit Transaction
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Date */}
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Food, Salary..."
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium mb-1">Amount</label>
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium mb-1">Type</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex justify-between pt-4">
            
            <button
              type="button"
              onClick={() => navigate("/transactions")}
              className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              Update
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default EditTransaction;