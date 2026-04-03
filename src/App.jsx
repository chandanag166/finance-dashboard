import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import TransactionsPage from "./pages/TransactionsPage";
import InsightsPage from "./pages/InsightsPage";
import AddTransaction from "./pages/AddTransaction";
import EditTransaction from "./pages/EditTransaction";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/transactions" element={<TransactionsPage />} />
      <Route path="/insights" element={<InsightsPage />} />
      <Route path="/add" element={<AddTransaction />} />
      <Route path="/edit/:id" element={<EditTransaction />} />
    </Routes>
  );
}

export default App;