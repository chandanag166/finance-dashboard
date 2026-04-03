import { useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import Insights from "../components/Insights/Insights"; // ✅ FIXED PATH

const InsightsPage = () => {
  const [role, setRole] = useState("viewer");

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 w-full min-h-screen bg-gray-100">
        {/* Navbar */}
        <Navbar role={role} setRole={setRole} />

        <div className="p-6 max-w-7xl mx-auto">
          {/* Title */}
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            Insights
          </h2>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl shadow">
              <p className="text-sm text-gray-500">
                Highest Spending Category
              </p>
              <h3 className="text-lg font-semibold">Rent</h3>
            </div>

            <div className="bg-white p-5 rounded-xl shadow">
              <p className="text-sm text-gray-500">Monthly Comparison</p>
              <h3 className="text-lg font-semibold">
                Expenses increased by 12%
              </h3>
            </div>

            <div className="bg-white p-5 rounded-xl shadow">
              <p className="text-sm text-gray-500">Tip</p>
              <h3 className="text-lg font-semibold">
                Reduce food expenses to save more
              </h3>
            </div>
          </div>

          {/* Extra Insights Component */}
          <div className="mt-6">
            <Insights />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsPage;